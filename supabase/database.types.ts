export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      snippets: {
        Row: {
          id: string;
          created_at: string;
          updated_at: string;
          title: string;
          language: string;
          code: string;
          user_id: string | null;
          is_public: boolean;
        };
        Insert: {
          id?: string;
          created_at?: string;
          updated_at?: string;
          title?: string;
          language: string;
          code: string;
          user_id?: string | null;
          is_public?: boolean;
        };
        Update: {
          id?: string;
          created_at?: string;
          updated_at?: string;
          title?: string;
          language?: string;
          code?: string;
          user_id?: string | null;
          is_public?: boolean;
        };
      };
      execution_logs: {
        Row: {
          id: string;
          created_at: string;
          language: string;
          status: string;
          execution_time_ms: number;
          user_id: string | null;
        };
        Insert: {
          id?: string;
          created_at?: string;
          language: string;
          status: string;
          execution_time_ms: number;
          user_id?: string | null;
        };
        Update: {
          id?: string;
          created_at?: string;
          language?: string;
          status?: string;
          execution_time_ms?: number;
          user_id?: string | null;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}
