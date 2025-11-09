import Notification from '../models/Notification.js';

export const createNotification = async ({ user, type, title, message, link, data }) => {
  try {
    const notification = new Notification({
      user,
      type,
      title,
      message,
      link,
      data
    });

    await notification.save();
    return notification;
  } catch (error) {
    console.error('Failed to create notification:', error);
    return null;
  }
};

export const createBulkNotifications = async (notifications) => {
  try {
    await Notification.insertMany(notifications);
    return true;
  } catch (error) {
    console.error('Failed to create bulk notifications:', error);
    return false;
  }
};
