'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Loader2, Users, Heart, DollarSign, TrendingUp, Shield, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';

interface User {
  _id: string;
  username: string;
  email: string;
  role: string;
  createdAt: string;
}

interface Creator {
  _id: string;
  displayName: string;
  category: string;
  totalDonations: number;
  donationsCount: number;
  isActive: boolean;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<User[]>([]);
  const [creators, setCreators] = useState<Creator[]>([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCreators: 0,
    totalDonations: 0,
    activeDonations: 0,
  });

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    } else if (status === 'authenticated') {
      if (session?.user?.role !== 'admin') {
        router.push('/');
      } else {
        fetchData();
      }
    }
  }, [status, session, router]);

  const fetchData = async () => {
    try {
      // Fetch users
      const usersRes = await fetch('/api/admin/users');
      const usersData = await usersRes.json();
      if (usersRes.ok) {
        setUsers(usersData.users);
        setStats(prev => ({ ...prev, totalUsers: usersData.users.length }));
      }

      // Fetch creators
      const creatorsRes = await fetch('/api/creators?limit=100');
      const creatorsData = await creatorsRes.json();
      if (creatorsRes.ok) {
        setCreators(creatorsData.creators);
        setStats(prev => ({ 
          ...prev, 
          totalCreators: creatorsData.creators.length,
          totalDonations: creatorsData.creators.reduce((sum: number, c: Creator) => sum + c.totalDonations, 0),
          activeDonations: creatorsData.creators.reduce((sum: number, c: Creator) => sum + c.donationsCount, 0),
        }));
      }
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (creatorId: string, isActive: boolean) => {
    try {
      const res = await fetch(`/api/creators/${creatorId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !isActive }),
      });

      if (res.ok) {
        fetchData(); // Reload data
      }
    } catch (error) {
      console.error('Error toggling creator status:', error);
    }
  };

  const handleDeleteCreator = async (creatorId: string, displayName: string) => {
    if (!confirm(`Are you sure you want to delete ${displayName}?`)) return;

    try {
      const res = await fetch(`/api/creators/${creatorId}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        fetchData(); // Reload data
      }
    } catch (error) {
      console.error('Error deleting creator:', error);
    }
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount / 100);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading || status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-10 w-10 text-pink-500 animate-spin" />
      </div>
    );
  }

  if (!session || session.user.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3">
            <Shield className="h-10 w-10 text-white" />
            <div>
              <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
              <p className="text-yellow-100">Platform management and overview</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-2">
              <Users className="h-6 w-6 text-blue-500" />
              <h3 className="text-sm font-medium text-gray-600">Total Users</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.totalUsers}</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-2">
              <Heart className="h-6 w-6 text-pink-500" fill="currentColor" />
              <h3 className="text-sm font-medium text-gray-600">Total Creators</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.totalCreators}</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-2">
              <DollarSign className="h-6 w-6 text-green-500" />
              <h3 className="text-sm font-medium text-gray-600">Total Raised</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{formatAmount(stats.totalDonations)}</p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-3 mb-2">
              <TrendingUp className="h-6 w-6 text-purple-500" />
              <h3 className="text-sm font-medium text-gray-600">Total Donations</h3>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stats.activeDonations}</p>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Users</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Username</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Role</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{user.username}</td>
                    <td className="py-3 px-4 text-gray-600">{user.email}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        user.role === 'admin' 
                          ? 'bg-yellow-100 text-yellow-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-500">{formatDate(user.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Creators Table */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Creators</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Raised</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Supporters</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {creators.map((creator) => (
                  <tr key={creator._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <Link href={`/creators/${creator._id}`} className="font-medium text-pink-500 hover:text-pink-600">
                        {creator.displayName}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{creator.category}</td>
                    <td className="py-3 px-4 font-bold text-green-600">
                      {formatAmount(creator.totalDonations)}
                    </td>
                    <td className="py-3 px-4 text-gray-600">{creator.donationsCount}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggleActive(creator._id, creator.isActive)}
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          creator.isActive 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {creator.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Link
                          href={`/creators/${creator._id}/edit`}
                          className="p-2 text-blue-500 hover:bg-blue-50 rounded"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => handleDeleteCreator(creator._id, creator.displayName)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}