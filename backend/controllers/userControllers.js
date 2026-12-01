const { uploadonCloudinary } = require("../config/cloudinary");
const User = require("../models/usermodel");
const Notification = require("../models/notificationModel");

exports.getCurrentuser = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).populate(
      "posts story shorts posts.author posts.comments following",
    );
    if (!user) {
      return res.status(400).json({ message: "user not found" });
    }
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: `get current user error ${error}` });
  }
};

exports.suggestedUsers = async (req, res) => {
  try {
    const users = await User.find({
      _id: { $ne: req.userId },
    }).select("-password");
    return res.status(200).json(users);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `get suggested user error ${error}` });
  }
};

exports.editProfile = async (req, res) => {
  try {
    const { name, userName, bio, profession, gender } = req.body;
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    const sameUserWithUsername = await User.findOne({ userName }).select(
      "-password",
    );

    if (
      sameUserWithUsername &&
      sameUserWithUsername._id.toString() !== req.userId.toString()
    ) {
      return res.status(400).json({ message: "Username already exists" });
    }

    let profileImage;
    if (req.file) {
      profileImage = await uploadonCloudinary(req.file.path);
    }

    user.name = name;
    user.userName = userName;
    if (profileImage) {
      user.profileImage = profileImage;
    }
    user.bio = bio;
    user.profession = profession;
    user.gender = gender;
    await user.save();
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: `error while editing ${error}` });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const userName = req.params.userName;
    const user = await User.findOne({ userName })
      .select("-password")
      .populate("posts shorts followers following");
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: `get profile error ${error}` });
  }
};

exports.follow = async (req, res) => {
  try {
    const currentUserId = req.userId;
    const targetUserId = req.params.targetUserId;
    if (!targetUserId) {
      return res.status(400).json({ message: "target user is not found" });
    }
    if (currentUserId == targetUserId) {
      return res.status(400).json({ message: "you cannot follow yourself" });
    }
    const currentUser = await User.findById(currentUserId);
    const targetUser = await User.findById(targetUserId);
    const isFollowing = currentUser.following.includes(targetUserId);
    if (isFollowing) {
      currentUser.following = currentUser.following.filter(
        (id) => id.toString() != targetUserId,
      );
      targetUser.followers = targetUser.followers.filter(
        (id) => id.toString() != currentUserId,
      );
      await currentUser.save();
      await targetUser.save();
      return res.status(200).json({
        following: false,
        message: "unfollowed successfully",
      });
    } else {
      currentUser.following.push(targetUserId);
      targetUser.followers.push(currentUserId);
      if (currentUser._id != targetUser._id) {
        const notification = await Notification.create({
          sender: currentUser._id,
          receiver: targetUser._id,
          type: "follow",
          message: "started following you",
        });
        const populatedNotification = await Notification.findById(notification._id,).populate("sender receiver");
        const receiverSocketId = getSocketId(targetUser._id);
        if (receiverSocketId) {
          io.to(receiverSocketId).emit("newNotification",populatedNotification);
        }
      }
      await currentUser.save();
      await targetUser.save();
      return res.status(200).json({
        following: true,
        message: "followed successfully",
      });
    }
  } catch (error) {
    return res.status(500).json({ message: `follow error ${error}` });
  }
};

exports.followingList = async (req, res) => {
  try {
    const result = await User.findById(req.userId);
    return res.status(200).json(result?.following);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `error while fetching following list${error}` });
  }
};

exports.search = async (req, res) => {
  try {
    const keyWord = req.query.keyWord;
    if (!keyWord) {
      res.status(400).json({ message: "keyword is required" });
    }
    const users = await User.find({
      $or: [
        { userName: { $regex: keyWord, $options: "i" } },
        { name: { $regex: keyWord, $options: "i" } },
      ],
    }).select("-password");
    return res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: `Error while searching ${error}` });
  }
};

exports.getAllNotifications = async(req,res)=>{
    try {
        const notifications = await Notification.find({
            receiver:req.userId
        }).populate("sender receiver post short").sort({createdAt:-1})
        return res.status(200).json(notifications)
    } catch (error) {
        return res.status(500).json({message:`error while fetching all notifications ${error}`})
    }
} 

exports.markasRead = async (req,res)=>{
    try {
        const {notificationId} = req.body
        if(Array.isArray(notificationId)){
          await Notification.updateMany(
            {_id : {$in : notificationId },receiver: req.userId},
            {$set: {isRead: true}}
          )
        }else{
          await Notification.findOneAndUpdate(
            {_id: notificationId,receiver: req.userId},
            {$set: {isRead : true}}
          )
        }
        return res.status(200).json({message:"marked as read"})
    } catch (error) {
        return res.status(500).json({message:`error while readingnotifications ${error}`})
    }
}