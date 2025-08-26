'use strict';

const mongoose = require('mongoose');
const { Schema } = mongoose;

const meetingSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    startTime: {
      type: Date,
      required: true,
    },
    endTime: {
      type: Date,
      required: true,
      validate: {
        validator: function (v) {
          return !this.startTime || v > this.startTime;
        },
        message: 'End time must be after start time',
      },
    },
    participants: [
      {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
      },
    ],
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

meetingSchema.index({ startTime: 1, endTime: 1 });

meetingSchema.pre('save', function (next) {
  if (!this.isModified('participants')) return next();

  this.participants = [...new Set(this.participants)];
  next();
});

const Meeting = mongoose.model('Meeting', meetingSchema);

module.exports = Meeting;