# Quiz App (React Native + Expo)

## About the App
A simple quiz application built using React Native and Expo.
Features include:
- Multiple-choice questions
- Shuffled question order
- Timer for each question
- Correct and wrong answer sounds
- Sound toggle saved using AsyncStorage
- Confetti animation on correct answers
- Progress bar and final score screen
- Clean and modular component structure

------------------------------------------------------------

## System Requirements
- Node.js - v24.11.0
- Expo - v54.0.16
- Expo CLI
- Git (optional)
- Expo Go app (for testing)

------------------------------------------------------------

## Install Expo CLI
npm install -g expo-cli

------------------------------------------------------------

## How to Install and Run the App

# Clone the project
git clone https://github.com/<username>/quiz-app.git
cd quiz-app

# Install dependencies
npm install
# or
yarn install

# Start the application
npx expo start

# Run on your device:
# 1. Open Expo Go app on your phone
# 2. Scan the QR code from your terminal or browser

------------------------------------------------------------

## Folder Structure

project/
  ├── components/
  ├── constants/
  ├── data/
  ├── screens/
  ├── types/
  ├── utils/
  ├── App.tsx


## Main Packages Used
react
react-native
expo
expo-audio
@react-navigation/native
@react-navigation/native-stack
@react-native-async-storage/async-storage
react-native-confetti-cannon
@expo/vector-icons

------------------------------------------------------------

## Features
- Shuffled quiz questions
- Timer per question
- Correct and wrong sound effects
- Sound on/off toggle stored in AsyncStorage
- Confetti animation on correct answers
- Progress bar
- Final score summary
- Modular and reusable components