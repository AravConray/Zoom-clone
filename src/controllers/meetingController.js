const meetingService = require('../services/meetingService');

module.exports = {
  createMeeting: async (req, res) => {
    try {
      const { title, startTime, endTime, participants, roomId } = req.body;
      const createdBy = req.user?.id || null;
      const meeting = await meetingService.createMeeting({
        title,
        startTime,
        endTime,
        participants,
        roomId,
        createdBy,
      });
      res.status(201).json({ success: true, data: meeting });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  },

  getMeetings: async (req, res) => {
    try {
      const { page = 1, limit = 10, ...filters } = req.query;
      const meetings = await meetingService.getAllMeetings({
        page: Number(page),
        limit: Number(limit),
        filters,
      });
      res.json({ success: true, data: meetings });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  },

  getMeetingById: async (req, res) => {
    try {
      const { id } = req.params;
      const meeting = await meetingService.getMeetingById(id);
      if (!meeting) {
        return res.status(404).json({ success: false, error: 'Meeting not found' });
      }
      res.json({ success: true, data: meeting });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  },

  updateMeeting: async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const meeting = await meetingService.updateMeeting(id, updates);
      if (!meeting) {
        return res.status(404).json({ success: false, error: 'Meeting not found' });
      }
      res.json({ success: true, data: meeting });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  },

  deleteMeeting: async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await meetingService.deleteMeeting(id);
      if (!deleted) {
        return res.status(404).json({ success: false, error: 'Meeting not found' });
      }
      res.json({ success: true, message: 'Meeting deleted successfully' });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  },
};