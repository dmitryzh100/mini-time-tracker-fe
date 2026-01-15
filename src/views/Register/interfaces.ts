export interface PageContent {
  subtitle: string;
  cardContent: React.ReactNode;
  navContent: React.ReactNode;
}

export interface ResolverContext {
  successMessage: string;
  onSuccess: (message: string) => void;
}
