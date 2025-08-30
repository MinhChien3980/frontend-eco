/**
 * Base interface for all use cases following Clean Architecture principles
 * @template TInput - Input parameter type
 * @template TOutput - Output result type
 */
export default interface IUsecase<TInput, TOutput> {
  /**
   * Execute the use case with the given input
   * @param input - The input parameters for the use case
   * @returns Promise resolving to the use case output
   */
  execute(input: TInput): Promise<TOutput>;
}
