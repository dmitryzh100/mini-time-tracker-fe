import { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { VerifyEmailPage } from "@views/VerifyEmail";

const LoadingFallback = (): React.ReactElement => (
  <div className="min-h-screen flex items-center justify-center">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
  </div>
);

const Page = (): React.ReactElement => (
  <Suspense fallback={<LoadingFallback />}>
    <VerifyEmailPage />
  </Suspense>
);

export default Page;
