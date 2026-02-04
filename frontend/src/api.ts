import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export interface Client {
    id: number;
    client_name: string;
    company_name: string;
    city: string;
    contact_person: string;
    phone: string;
    email: string;
}

export interface Case {
    id: number;
    client_id: number;
    invoice_number: string;
    invoice_amount: number;
    invoice_date: string;
    due_date: string;
    status: 'New' | 'In Follow-up' | 'Partially Paid' | 'Closed';
    last_follow_up_notes?: string;
    client?: Client;
}

export const getClients = async () => {
    const response = await api.get<Client[]>('/clients');
    return response.data;
};

export const createClient = async (client: Omit<Client, 'id'>) => {
    const response = await api.post<Client>('/clients', client);
    return response.data;
};

export const getCases = async (status?: string, sortByDueDate?: 'asc' | 'desc') => {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (sortByDueDate) params.append('sort_by_due_date', sortByDueDate);

    const response = await api.get<Case[]>(`/cases?${params.toString()}`);
    return response.data;
};

export const getCase = async (id: number) => {
    const response = await api.get<Case>(`/cases/${id}`);
    return response.data;
};

export const createCase = async (caseData: Omit<Case, 'id' | 'client'>) => {
    const response = await api.post<Case>('/cases', caseData);
    return response.data;
};

export const updateCase = async (id: number, data: Partial<Case>) => {
    const response = await api.patch<Case>(`/cases/${id}`, data);
    return response.data;
};
