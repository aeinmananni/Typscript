export type HumanType = {
  id: number;
  firstName: string;
  lastName: string;
  hobbise: string[];
  rols: RolsType;
};

export type RolsType = {
  id: number;
  description?: string;
};
