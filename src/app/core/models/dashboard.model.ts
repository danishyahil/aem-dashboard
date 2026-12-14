export interface ChartItem {
  name: string;
  value: number;
}

export interface UserRow {
  firstName: string;
  lastName: string;
  username: string;
}

export interface DashboardResponse {
  success: boolean;
  chartDonut: ChartItem[];
  chartBar: ChartItem[];
  tableUsers: UserRow[];
}