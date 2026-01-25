import { userRouter } from "~/server/api/routers/user";
import { healthRecordRouter } from "~/server/api/routers/healthRecord";
import { riskAnalysisRouter } from "~/server/api/routers/riskAnalysis";
import { createCallerFactory, createTRPCRouter } from "~/server/api/trpc";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  user: userRouter,
  healthRecord: healthRecordRouter,
  riskAnalysis: riskAnalysisRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;

/**
 * Create a server-side caller for the tRPC API.
 * @example
 * const trpc = createCaller(createContext);
 * const res = await trpc.post.all();
 *       ^? Post[]
 */
export const createCaller = createCallerFactory(appRouter);
