# YouTube Auto-Pause & Resume

A lightweight browser extension for Microsoft Edge and Google Chrome that automatically manages YouTube playback based on tab visibility.

## Overview

This extension is designed to enhance multitasking. It automatically pauses a YouTube video when you switch to another tab or minimize your browser, and resumes playback the moment you return. It is built using the latest **Manifest V3** standards.

## Features

- **Automatic Play/Pause:** Uses the Page Visibility API to detect when a tab is active or hidden.
- **Manual Override Protection:** If you manually pause a video, the extension won't force it to play when you return to the tab.
- **Performance Focused:** Minimal code footprint with no background processes running when YouTube is not open.
- **Privacy First:** No data collection; the extension only interacts with the local video element on the page.

## Tech Stack

- **Language:** JavaScript (ES6+)
- **Format:** Manifest V3
- **APIs:** Browser Page Visibility API, DOM Manipulation

## Installation (Developer Mode)

Since this extension is in development, you can install it manually on Microsoft Edge or Chrome:

1.  **Download** or clone this repository to your local machine.
2.  Open your browser and navigate to `edge://extensions/` (or `chrome://extensions/`).
3.  Enable **Developer mode** (usually a toggle in the corner).
4.  Click **Load unpacked**.
5.  Select the folder containing the extension files.

## Project Structure

- `manifest.json`: Configuration and permissions for the extension.
- `content.js`: The core logic that interacts with the YouTube video player.

---
