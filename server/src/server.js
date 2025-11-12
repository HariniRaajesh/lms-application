require('dotenv').config();
const http = require('http');
const mongoose = require('mongoose');
const path = require('path');
const express = require('express');
const { app } = require('./app');

const PORT = process.env.PORT || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI ||
  'mongodb+srv://vedhamaniprabakar:prabavj1503@cluster0.bnrac.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

// ✅ Serve PDFs and other static files
app.use(
  ['/files', '/api/files'], // ✅ allow both routes
  (req, res, next) => {
    console.log(`📁 File requested: ${req.url}`);
    next();
  },
  express.static(path.join(__dirname, '../files'))
);



async function start() {
  try {
    await mongoose.connect(MONGODB_URI);
    const server = http.createServer(app);

    // ✅ WebSocket Chat Setup
    const { Server } = require('socket.io');
    const io = new Server(server, { cors: { origin: '*' } });
    const { ChatMessage } = require('./models/ChatMessage');

    io.on('connection', (socket) => {
      console.log('🟢 New client connected');

      socket.on('join-course', (courseId) => {
        socket.join(`course-${courseId}`);
        console.log(`👋 Joined room: course-${courseId}`);
      });

      socket.on('send-message', async (data) => {
        try {
          const { courseId, senderId, message } = data;
          const chatMsg = await ChatMessage.create({
            course: courseId,
            sender: senderId,
            message,
          });

          const populated = await ChatMessage.findById(chatMsg._id).populate(
            'sender',
            'name email'
          );

          io.to(`course-${courseId}`).emit('new-message', populated);
        } catch (err) {
          console.error('❌ Failed to send message:', err.message);
          socket.emit('error', { message: 'Failed to send message' });
        }
      });

      socket.on('disconnect', () => {
        console.log('🔴 Client disconnected');
      });
    });

    app.locals.io = io;

    // ✅ Start server
    server.listen(PORT, () => {
      console.log('\n' + '='.repeat(60));
      console.log('🚀 Nerdshub LMS Server Started');
      console.log('='.repeat(60));
      console.log(`📡 API Server: http://localhost:${PORT}`);
      console.log(`🗄️  Database: Connected to MongoDB`);
      console.log(`📘 Serving PDFs from: ${path.join(__dirname, '../files')}`);
      console.log(`🔐 JWT Auth: Enabled`);

      if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
        console.log(`✅ Google OAuth: Configured and Ready`);
      } else {
        console.log(`⚠️  Google OAuth: Not Configured`);
        console.log(`   → Email/password auth is working`);
      }

      console.log('='.repeat(60) + '\n');
    });
  } catch (err) {
    console.error('❌ Failed to start server', err);
    process.exit(1);
  }
}

start();