export interface Credential {
  id: string;
  applicationName: string;
  username: string;
  password: string;
  notes?: string;
  url?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CredentialFormData {
  applicationName: string;
  username: string;
  password: string;
  notes?: string;
  url?: string;
  tags: string[];
}
