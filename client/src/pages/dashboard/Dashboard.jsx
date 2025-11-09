import useAuthStore from '../../store/authStore';
const Dashboard = () => {
  const { user } = useAuthStore();
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Welcome, {user?.firstName}!</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-2">Dashboard Overview</h3>
          <p className="text-gray-600">Your personalized dashboard - To be implemented</p>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;