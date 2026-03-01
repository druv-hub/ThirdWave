# SafeSpace - React Native App Setup

This is a React Native/Expo version of the SafeSpace survivor support app. Follow these steps to get it running on your device.

## Prerequisites

- Node.js 16+ installed
- npm or yarn package manager
- Expo CLI installed globally: `npm install -g expo-cli`

## Installation Steps

### 1. Setup Project

```bash
# Navigate to the project directory
cd /path/to/safespace-app

# Install dependencies using the package.json from RN_package.json
npm install
# OR if using yarn
yarn install
```

### 2. Rename Package File (if needed)

If you're using this setup, the dependencies are listed in `RN_package.json`. You may want to replace the main `package.json` with the React Native version:

```bash
# Back up original package.json
cp package.json package.json.web

# Use React Native package.json
cp RN_package.json package.json

# Install dependencies
npm install
```

### 3. Run the App

#### On Development Server (Best for Testing)

```bash
# Start the Expo development server
npm start
# or
expo start
```

Then:
- Press `i` to open in iOS Simulator
- Press `a` to open in Android Emulator
- Scan QR code with Expo Go app on your phone

#### On Physical Device

1. Install the Expo Go app from your device's app store
2. Run `npm start` or `expo start`
3. Scan the QR code with your device

#### Build for iOS

```bash
eas build --platform ios
```

#### Build for Android

```bash
eas build --platform android
```

## Project Structure

```
rn-app/
├── App.tsx                 # Main app with navigation setup
├── screens/                # Screen components
│   ├── HomeScreen.tsx      # Home/Dashboard with crisis button
│   ├── DocumentScreen.tsx  # Document incident records
│   ├── SupportScreen.tsx   # Support & therapy resources
│   ├── SafetyScreen.tsx    # Safety planning
│   └── MoreScreen.tsx      # Settings & legal resources
└── components/
    ├── EmergencyExitModal.tsx    # Emergency exit feature
    └── TabBarIcon.tsx            # Navigation icons
```

## Features

✓ **Bottom Tab Navigation** - 5-tab interface (Home, Document, Support, Safety, More)
✓ **Emergency Exit Button** - Quick access to decoy "Weather" screen
✓ **Crisis Support** - 24/7 hotline numbers and chat resources
✓ **Document Recording** - Safe incident documentation with privacy controls
✓ **Safety Planning** - Checklists, emergency contacts, nearby shelters
✓ **Therapy Resources** - Find therapists, support groups, coping tools
✓ **Legal Resources** - FIR guides, court process info, survivor rights
✓ **Offline-Ready** - Core functionality works without internet
✓ **Multi-Language Support** - Built-in language selection

## Configuration

### Colors & Theme

Update the color schemes in each screen file:
- Primary: `#2E5266` (Calm blue)
- Background: `#F8FAFB` (Off-white)
- Accent: `#10B981` (Soft green for positive states)
- Destructive: `#DC2626` (Red for emergency)

### Fonts

The app uses system fonts by default. To add custom fonts:

1. Place font files in `assets/fonts/`
2. Update `App.tsx` to load them with `useFonts()`
3. Apply with `fontFamily: 'FontName'` in styles

## Troubleshooting

### "Modules not found" Error
```bash
npm install
# Clear cache if needed
npm start -- --clear
```

### Icons not showing
Ensure `react-native-feather` is installed:
```bash
npm install react-native-feather
```

### Build errors
Clear cache and reinstall:
```bash
rm -rf node_modules
npm install
npm start -- --clear
```

## Next Steps

1. Replace dummy data with real API calls
2. Add AsyncStorage for local data persistence
3. Implement secure encryption for sensitive documents
4. Add Firebase/backend for cloud sync
5. Setup app signing for TestFlight/Play Store deployment

## Support

For Expo documentation: https://docs.expo.dev
For React Native: https://reactnative.dev

---

**Built with trauma-informed design principles** 💚
