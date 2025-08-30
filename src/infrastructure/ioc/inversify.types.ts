/**
 * Dependency injection type definitions
 * Symbols for all dependencies used in the IoC container
 */
const TYPES = {
  // HTTP Clients
  HttpClient: Symbol.for('HttpClient'),
  HttpServer: Symbol.for('HttpServer'),

  // Authentication
  IUserRepository: Symbol.for('IUserRepository'),
  IOTPRepository: Symbol.for('IOTPRepository'),
  ClientUserRepository: Symbol.for('ClientUserRepository'),
  ClientOTPRepository: Symbol.for('ClientOTPRepository'),

  // Products
  IProductRepository: Symbol.for('IProductRepository'),
  ClientProductRepository: Symbol.for('ClientProductRepository'),

  // Orders
  IOrderRepository: Symbol.for('IOrderRepository'),
  ClientOrderRepository: Symbol.for('ClientOrderRepository'),

  // Shops
  IShopRepository: Symbol.for('IShopRepository'),
  ClientShopRepository: Symbol.for('ClientShopRepository'),

  // Location
  ICityRepository: Symbol.for('ICityRepository'),
  IDistrictRepository: Symbol.for('IDistrictRepository'),
  IWardRepository: Symbol.for('IWardRepository'),
  ClientCityRepository: Symbol.for('ClientCityRepository'),
  ClientDistrictRepository: Symbol.for('ClientDistrictRepository'),
  ClientWardRepository: Symbol.for('ClientWardRepository'),

  // Appointments
  IAppointmentRepository: Symbol.for('IAppointmentRepository'),
  ClientAppointmentRepository: Symbol.for('ClientAppointmentRepository'),

  // Conversations/Chat
  IConversationRepository: Symbol.for('IConversationRepository'),
  ClientConversationRepository: Symbol.for('ClientConversationRepository'),

  // Promotions
  IPromotionRepository: Symbol.for('IPromotionRepository'),
  ClientPromotionRepository: Symbol.for('ClientPromotionRepository'),

  // Sliders
  ISliderRepository: Symbol.for('ISliderRepository'),
  ISliderImageRepository: Symbol.for('ISliderImageRepository'),
  ClientSliderRepository: Symbol.for('ClientSliderRepository'),
  ClientSliderImageRepository: Symbol.for('ClientSliderImageRepository'),

  // Use Cases - Authentication
  LoginUsecase: Symbol.for('LoginUsecase'),
  RegisterUsecase: Symbol.for('RegisterUsecase'),
  SendOTPUsecase: Symbol.for('SendOTPUsecase'),
  VerifyOTPUsecase: Symbol.for('VerifyOTPUsecase'),
  GetUserProfileUsecase: Symbol.for('GetUserProfileUsecase'),
  UpdateUserProfileUsecase: Symbol.for('UpdateUserProfileUsecase'),

  // Use Cases - Products
  GetProductsUsecase: Symbol.for('GetProductsUsecase'),
  GetProductBySlugUsecase: Symbol.for('GetProductBySlugUsecase'),
  SearchProductsUsecase: Symbol.for('SearchProductsUsecase'),

  // Use Cases - Orders
  CreateOrderUsecase: Symbol.for('CreateOrderUsecase'),
  GetOrdersUsecase: Symbol.for('GetOrdersUsecase'),
  GetOrderDetailUsecase: Symbol.for('GetOrderDetailUsecase'),
  TrackOrderUsecase: Symbol.for('TrackOrderUsecase'),

  // Use Cases - Shops
  GetShopsUsecase: Symbol.for('GetShopsUsecase'),
  GetShopDetailUsecase: Symbol.for('GetShopDetailUsecase'),
  GetShopServicesUsecase: Symbol.for('GetShopServicesUsecase'),

  // Use Cases - Bookings
  CreateBookingUsecase: Symbol.for('CreateBookingUsecase'),
  GetBookingsUsecase: Symbol.for('GetBookingsUsecase'),
  CancelBookingUsecase: Symbol.for('CancelBookingUsecase'),

  // Use Cases - Location
  GetCitiesUsecase: Symbol.for('GetCitiesUsecase'),
  GetDistrictsUsecase: Symbol.for('GetDistrictsUsecase'),
  GetWardsUsecase: Symbol.for('GetWardsUsecase'),

  // Use Cases - Chat
  GetConversationsUsecase: Symbol.for('GetConversationsUsecase'),
  SendMessageUsecase: Symbol.for('SendMessageUsecase'),
  GetMessagesUsecase: Symbol.for('GetMessagesUsecase'),

  // Use Cases - Promotions
  GetUserPromotionsUsecase: Symbol.for('GetUserPromotionsUsecase'),
  ApplyPromotionUsecase: Symbol.for('ApplyPromotionUsecase'),

  // Use Cases - Sliders
  GetActiveSliderImagesUsecase: Symbol.for('GetActiveSliderImagesUsecase'),

  // Use Cases - Account Management
  GetUserAddressesUsecase: Symbol.for('GetUserAddressesUsecase'),
  CreateUserAddressUsecase: Symbol.for('CreateUserAddressUsecase'),
  UpdateUserAddressUsecase: Symbol.for('UpdateUserAddressUsecase'),
  DeleteUserAddressUsecase: Symbol.for('DeleteUserAddressUsecase'),

  // Use Cases - Appointments
  GetAppointmentsUsecase: Symbol.for('GetAppointmentsUsecase'),
  CreateAppointmentUsecase: Symbol.for('CreateAppointmentUsecase'),
  CancelAppointmentUsecase: Symbol.for('CancelAppointmentUsecase'),
  RescheduleAppointmentUsecase: Symbol.for('RescheduleAppointmentUsecase'),

  // Initialization
  IInitializationRepository: Symbol.for('IInitializationRepository'),
  GetAccessTokenUsecase: Symbol.for('GetAccessTokenUsecase'),
} as const;

export default TYPES;
