import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom'; // Fixed import
import { useDispatch, useSelector } from 'react-redux';
import axiosClient from '../utils/axiosClient';
import { logoutUser } from '../authSlice';

function Homepage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [problems, setProblems] = useState([]);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [filters, setFilters] = useState({
    difficulty: 'all',
    tag: 'all',
    status: 'all' 
  });
  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const { data } = await axiosClient.get('/problem/getAllProblem');
        setProblems(data);
        console.log(data);
      } catch (error) {
        console.error('Error fetching problems:', error);
      }
    };
    const fetchSolvedProblems = async () => {
      try {
        const { data } = await axiosClient.get('/problem/problemSolvedByUser');
        setSolvedProblems(data);
      } catch (error) {
        console.error('Error fetching solved problems:', error);
      }
    };

    fetchProblems();
    if (user) fetchSolvedProblems();
  }, [user]);
console.log("Mahakal");
  const handleLogout = () => {
    dispatch(logoutUser());
    setSolvedProblems([]); // Clear solved problems on logout
  };

  const filteredProblems = problems.filter(problem => {
    const difficultyMatch = filters.difficulty === 'all' || problem.difficulty === filters.difficulty;
    const tagMatch = filters.tag === 'all' || problem.tags === filters.tag;
    const statusMatch = filters.status === 'all' || 
                      solvedProblems.some(sp => sp._id === problem._id);
    return difficultyMatch && tagMatch && statusMatch;
  });
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
  {/* Navigation Bar */}
  <nav className="navbar bg-white border-b border-gray-200 shadow-sm px-6 py-3">
    <div className="flex-1">
      <NavLink 
        to="/" 
        className="btn btn-ghost text-xl font-bold text-gray-800 hover:text-primary transition-colors duration-200"
      >
        <span className="text-primary">Code</span>Lab
      </NavLink>
    </div>
    
    <div className="flex-none gap-4">
      <div className="dropdown dropdown-end">
        <div 
          tabIndex={0} 
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 hover:from-primary/15 hover:to-primary/10 transition-all duration-200 cursor-pointer group border border-gray-100"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white font-semibold text-sm">
            {user?.firstName?.charAt(0)}
          </div>
          <div className="flex flex-col items-start">
            <span className="font-semibold text-gray-800 text-sm">{user?.firstName}</span>
            <span className="text-xs text-gray-500 capitalize">{user?.role}</span>
          </div>
          <svg 
            className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        
        <ul className="mt-2 p-2 shadow-lg menu menu-compact dropdown-content bg-white rounded-xl w-56 border border-gray-100">
          <li>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 py-3 px-4 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </li>
          {console.log(user.role)}
          {user.role == 'admin' && (
            <li>
              <NavLink 
                to="/admin"
                className="flex items-center gap-3 py-3 px-4 text-gray-700 hover:bg-primary/10 hover:text-primary rounded-lg transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Admin Panel
              </NavLink>
            </li>
          )}
        </ul>
      </div>
    </div>
  </nav>

      {/* Main Content */}
     <div className="container mx-auto p-6">
  {/* Filters with Premium Glass 3D Effect */}
  <div className="flex flex-wrap gap-6 mb-8">

    {/* Status Filter */}
    <div className="relative group perspective-[1200px]">
      <div className="relative transform-gpu transition-all duration-500 ease-out 
                      group-hover:-translate-y-2 group-hover:scale-[1.04] group-hover:rotate-x-6">
        
        {/* Glow Layer */}
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br 
                        from-blue-400/30 via-indigo-400/20 to-purple-400/30 
                        opacity-70 blur-xl group-hover:opacity-100 transition-all duration-500"></div>

        <select 
          // className="relative select select-bordered w-full min-w-[190px]
          //            bg-white/80 backdrop-blur-xl
          //            border border-white/40
          //            rounded-3xl py-3 px-5
          //            text-gray-800 font-semibold tracking-wide
          //            shadow-xl shadow-blue-500/10
          //            hover:border-blue-400/60
          //            focus:outline-none focus:ring-2 focus:ring-blue-400/50
          //            transition-all duration-300 cursor-pointer z-10"
          className="relative select select-bordered w-full min-w-[190px]
           h-12 px-5
           bg-white/80 backdrop-blur-xl
           border border-white/40
           rounded-3xl
           text-gray-800 font-semibold tracking-wide
           shadow-xl shadow-blue-500/10
           hover:border-blue-400/60
           focus:outline-none focus:ring-2 focus:ring-blue-400/50
           transition-all duration-300 cursor-pointer z-10
           leading-normal"
          value={filters.status}
          onChange={(e) => {
            setFilters({...filters, status: e.target.value});
            e.currentTarget.parentElement.classList.add('active-glow');
            setTimeout(() => {
              e.currentTarget.parentElement.classList.remove('active-glow');
            }, 500);
          }}
        >
          <option value="all">All Problems</option>
          <option value="solved">Solved Problems</option>
        </select>
      </div>

      {/* Floating Shadow */}
      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2
                      w-4/5 h-3 rounded-full
                      bg-blue-400/30 blur-lg
                      opacity-60 group-hover:opacity-90 transition-all duration-500">
      </div>
    </div>

    {/* Difficulty Filter */}
    <div className="relative group perspective-[1200px]">
      <div className="relative transform-gpu transition-all duration-500 ease-out 
                      group-hover:-translate-y-2 group-hover:scale-[1.04] group-hover:rotate-x-6">
        
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br 
                        from-emerald-400/30 via-green-400/20 to-lime-400/30
                        opacity-70 blur-xl group-hover:opacity-100 transition-all duration-500"></div>

        <select 
          // className="relative select select-bordered w-full min-w-[190px]
          //            bg-white/80 backdrop-blur-xl
          //            border border-white/40
          //            rounded-3xl py-3 px-5
          //            text-gray-800 font-semibold tracking-wide
          //            shadow-xl shadow-green-500/10
          //            hover:border-green-400/60
          //            focus:outline-none focus:ring-2 focus:ring-green-400/50
          //            transition-all duration-300 cursor-pointer z-10"
          
        
  className="select select-bordered w-full min-w-[190px]
             h-12 px-5
             bg-white/80 backdrop-blur-xl
             border border-white/40
             rounded-full
             text-gray-800 font-medium
             shadow-lg
             hover:border-green-400
             focus:outline-none focus:ring-2 focus:ring-green-400
             transition duration-300"
>
          value={filters.difficulty}
          onChange={(e) => {
            setFilters({...filters, difficulty: e.target.value});
            e.currentTarget.parentElement.classList.add('active-glow');
            setTimeout(() => {
              e.currentTarget.parentElement.classList.remove('active-glow');
            }, 500);
          }}
        
          <option value="all">All Difficulties</option>
          <option value="easy" className="text-green-600 font-semibold">Easy</option>
          <option value="medium" className="text-yellow-600 font-semibold">Medium</option>
          <option value="hard" className="text-red-600 font-semibold">Hard</option>
        </select>
      </div>

      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2
                      w-4/5 h-3 rounded-full
                      bg-green-400/30 blur-lg
                      opacity-60 group-hover:opacity-90 transition-all duration-500">
      </div>
    </div>

    {/* Tags Filter */}
    <div className="relative group perspective-[1200px]">
      <div className="relative transform-gpu transition-all duration-500 ease-out 
                      group-hover:-translate-y-2 group-hover:scale-[1.04] group-hover:rotate-x-6">
        
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br 
                        from-orange-400/30 via-pink-400/20 to-rose-400/30
                        opacity-70 blur-xl group-hover:opacity-100 transition-all duration-500"></div>

        <select 
          // className="relative select select-bordered w-full min-w-[190px]
          //            bg-white/80 backdrop-blur-xl
          //            border border-white/40
          //            rounded-3xl py-3 px-5
          //            text-gray-800 font-semibold tracking-wide
          //            shadow-xl shadow-orange-500/10
          //            hover:border-orange-400/60
          //            focus:outline-none focus:ring-2 focus:ring-orange-400/50
          //            transition-all duration-300 cursor-pointer z-10"
          className="relative select select-bordered w-full min-w-[190px]
           h-12 px-5
           bg-white/80 backdrop-blur-xl
           border border-white/40
           rounded-3xl
           text-gray-800 font-semibold tracking-wide
           shadow-xl shadow-orange-500/10
           hover:border-orange-400/60
           focus:outline-none focus:ring-2 focus:ring-orange-400/50
           transition-all duration-300 cursor-pointer z-10
           leading-normal"
          value={filters.tag}
          onChange={(e) => {
            setFilters({...filters, tag: e.target.value});
            e.currentTarget.parentElement.classList.add('active-glow');
            setTimeout(() => {
              e.currentTarget.parentElement.classList.remove('active-glow');
            }, 500);
          }}
        >
          <option value="all">All Tags</option>
          <option value="array">Array</option>
          <option value="linkedList">Linked List</option>
          <option value="graph">Graph</option>
          <option value="dp">DP</option>
        </select>
      </div>

      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2
                      w-4/5 h-3 rounded-full
                      bg-orange-400/30 blur-lg
                      opacity-60 group-hover:opacity-90 transition-all duration-500">
      </div>
    </div>

  </div>
</div>


  {/* Add this CSS for the glow animation */}
        {/* Problems List */}
       <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {filteredProblems.map(problem => (
    <div
      key={problem._id}
      className="card bg-base-100 relative overflow-hidden
                 border border-base-300
                 shadow-md
                 transition-all duration-500 ease-out
                 hover:-translate-y-2 hover:scale-[1.02]
                 hover:shadow-[0_0_30px_rgba(0,0,0,0.8)]
                 hover:border-primary"
    >
      {/* Dark Glow Layer */}
      <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500
                      bg-gradient-to-br from-black/60 via-transparent to-black/60 pointer-events-none">
      </div>

      <div className="card-body space-y-3 relative z-10">
        
        {/* Title & Solved Badge */}
        <div className="flex items-start justify-between gap-2">
          <h2 className="card-title text-lg font-semibold leading-snug">
            <NavLink
              to={`/problem/${problem._id}`}
              className="hover:text-primary transition-colors duration-300"
            >
              {problem.title}
            </NavLink>
          </h2>

          {solvedProblems.some(sp => sp._id === problem._id) && (
            <div className="badge badge-success badge-outline gap-1
                            shadow-[0_0_12px_rgba(34,197,94,0.8)]
                            animate-pulse">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              Solved
            </div>
          )}
        </div>

        {/* Difficulty & Tags */}
        <div className="flex flex-wrap gap-2">
          <div
            className={`badge px-3 py-3 text-sm font-medium
                        shadow-[0_0_10px_rgba(0,0,0,0.6)]
                        ${getDifficultyBadgeColor(problem.difficulty)}`}
          >
            {problem.difficulty}
          </div>

          <div className="badge badge-info badge-outline px-3 py-3 text-sm
                          shadow-[0_0_10px_rgba(59,130,246,0.6)]">
            #{problem.tags}
          </div>
        </div>

      </div>
    </div>
  ))}
</div>

</div>
  );
}

const getDifficultyBadgeColor = (difficulty) => {
  switch (difficulty.toLowerCase()) {
    case 'easy': return 'badge-success';
    case 'medium': return 'badge-warning';
    case 'hard': return 'badge-error';
    default: return 'badge-neutral';
  }
};

export default Homepage;



