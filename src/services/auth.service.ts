import { API_ENDPOINTS } from "@common/constants";
import {
  SignUpDto,
  SignInDto,
  AuthResponse,
  RefreshTokenDto,
  TokenResponse,
  ForgotPasswordDto,
  ResetPasswordDto,
  VerifyEmailDto,
  ResendVerificationDto,
  MessageResponse,
} from "@common/types";
import { BaseApi } from "./base.api";

class AuthService extends BaseApi {
  async signUp(data: SignUpDto): Promise<MessageResponse> {
    return this.post<MessageResponse, SignUpDto>(
      API_ENDPOINTS.AUTH_SIGN_UP,
      data,
      false
    );
  }

  async signIn(data: SignInDto): Promise<AuthResponse> {
    return this.post<AuthResponse, SignInDto>(
      API_ENDPOINTS.AUTH_SIGN_IN,
      data,
      false
    );
  }

  async signOut(): Promise<MessageResponse> {
    return this.post<MessageResponse, object>(API_ENDPOINTS.AUTH_SIGN_OUT, {}, true);
  }

  async refreshToken(data: RefreshTokenDto): Promise<TokenResponse> {
    return this.post<TokenResponse, RefreshTokenDto>(
      API_ENDPOINTS.AUTH_REFRESH,
      data,
      false
    );
  }

  async forgotPassword(data: ForgotPasswordDto): Promise<MessageResponse> {
    return this.post<MessageResponse, ForgotPasswordDto>(
      API_ENDPOINTS.AUTH_FORGOT_PASSWORD,
      data,
      false
    );
  }

  async resetPassword(data: ResetPasswordDto): Promise<MessageResponse> {
    return this.post<MessageResponse, ResetPasswordDto>(
      API_ENDPOINTS.AUTH_RESET_PASSWORD,
      data,
      false
    );
  }

  async verifyEmail(data: VerifyEmailDto): Promise<MessageResponse> {
    return this.post<MessageResponse, VerifyEmailDto>(
      API_ENDPOINTS.AUTH_VERIFY_EMAIL,
      data,
      false
    );
  }

  async resendVerification(data: ResendVerificationDto): Promise<MessageResponse> {
    return this.post<MessageResponse, ResendVerificationDto>(
      API_ENDPOINTS.AUTH_RESEND_VERIFICATION,
      data,
      false
    );
  }
}

export const authService = new AuthService();
