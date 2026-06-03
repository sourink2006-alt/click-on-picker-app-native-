export type AuthStackParamList = {
  Registration: undefined;
  OTPVerification: undefined;
  Permissions: undefined;
  PersonalDetails: undefined;
  CitySelection: undefined;
  HubSelection: undefined;
  AadhaarVerification: undefined;
  AadhaarOTP: undefined;
  PANUpload: { uri?: string } | undefined;
  PANCapture: undefined;
  SelfieInstructions: undefined;
  SelfieCamera: undefined;
  BankDetails: undefined;
};

export type MainTabParamList = {
  DashboardTab: undefined;
  OrdersTab: undefined;
  EarningsTab: undefined;
  AlertsTab: undefined;
  ProfileTab: undefined;
};

export type MainStackParamList = {
  MainTabs: undefined;
  OrderDetails: { orderId: string };
  PickingScreen: { orderId: string };
  PackingScreen: { orderId: string };
  OrderCompletionScreen: { orderId: string };
  ColdBagVerification: { orderId: string };
  HelpSupport: undefined;
  TutorialVideos: undefined;
  EarningsBreakdown: undefined;
  Settings: undefined;
  LiveSelfieVerification: undefined;
  QRScanner: undefined;
  EditProfile: undefined;
  AlertDetails: { id: string };
  Terms: undefined;
  Privacy: undefined;
  EditBankDetails: undefined;
  LanguageSelection: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};
