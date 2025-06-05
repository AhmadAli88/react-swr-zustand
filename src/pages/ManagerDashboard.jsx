import useAuthStore from '@/store/authStore';
import { useDashboardStats } from '@/hooks/useSWR';

export default function ManagerDashboard() {
  const user = useAuthStore((state) => state.user?.data);
  const { data: stats, isLoading } = useDashboardStats();
  
  return (
    <div className="p-6 bg-gray-50 min-h-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Manager Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome, {user?.firstName || 'Manager'}! Manage your team effectively.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {isLoading ? (
          [...Array(4)].map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 animate-pulse">
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-8 bg-gray-200 rounded mb-1"></div>
              <div className="h-3 bg-gray-200 rounded"></div>
            </div>
          ))
        ) : (
          <>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Team Members</h3>
              <p className="text-3xl font-bold text-blue-600">{stats?.teamMembers || 12}</p>
              <p className="text-sm text-gray-500 mt-1">Active members</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Projects</h3>
              <p className="text-3xl font-bold text-green-600">{stats?.projects || 8}</p>
              <p className="text-sm text-gray-500 mt-1">In progress</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Tasks Due</h3>
              <p className="text-3xl font-bold text-orange-600">{stats?.tasksDue || 15}</p>
              <p className="text-sm text-gray-500 mt-1">This week</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Team Performance</h3>
              <p className="text-3xl font-bold text-purple-600">{stats?.teamPerformance || '87%'}</p>
              <p className="text-sm text-gray-500 mt-1">Overall score</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}