import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import type { Tenant } from '../types';

export const useTenant = () => {
  const { tenant, setTenant } = useAuthStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getTenantFromSubdomain = async () => {
      try {
        const hostname = window.location.hostname;
        const parts = hostname.split('.');
        
        // Check if we have a subdomain (e.g., tenant1.localhost or tenant1.example.com)
        let subdomain = '';
        if (parts.length > 1 && parts[0] !== 'www') {
          subdomain = parts[0];
        } else if (parts.length === 1 && parts[0] !== 'localhost' && parts[0] !== '127.0.0.1') {
          subdomain = parts[0];
        }

        if (subdomain) {
          // In a real app, you would fetch tenant data from your API
          // For demo purposes, we'll simulate this
          const mockTenant: Tenant = {
            id: 'tenant-1',
            name: `${subdomain.charAt(0).toUpperCase() + subdomain.slice(1)} Tenant`,
            subdomain,
            status: 'active',
            createdAt: new Date(),
            updatedAt: new Date(),
          };
          
          setTenant(mockTenant);
        }
      } catch (error) {
        console.error('Error fetching tenant:', error);
      } finally {
        setLoading(false);
      }
    };

    getTenantFromSubdomain();
  }, [setTenant]);

  return { tenant, loading };
};

export const extractSubdomain = (hostname: string): string | null => {
  const parts = hostname.split('.');
  
  // Handle localhost and IP addresses
  if (parts[0] === 'localhost' || parts[0] === '127.0.0.1') {
    return null;
  }
  
  // Handle subdomains
  if (parts.length > 2 || (parts.length === 2 && parts[0] !== 'www')) {
    return parts[0];
  }
  
  return null;
};
