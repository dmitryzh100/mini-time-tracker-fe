import { PageContent, ResolverContext } from "./interfaces";

export type PageState = "form" | "success";

export type ContentResolver = (context: ResolverContext) => PageContent;
