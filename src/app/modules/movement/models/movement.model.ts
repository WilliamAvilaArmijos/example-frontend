export interface Movement {
  id: number;
  amount: number;
  type: string;
  date?: string;
  description: string;
  accountId: number;
}
