# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



<!-- Navigation bar -->
 <nav className="navbar bg-base-100 shadow-lg px-4">
        <div className="flex-1 bg-amber-600 rounded-3xl">
          <NavLink to="/" className="btn btn-ghost text-xl">Coding Plateform 
          <h1>Handler Name:: Rajan Pandey</h1> 
          </NavLink>
        </div>
        <div className="flex-none gap-4">
          <div className="dropdown dropdown-end">
            <div tabIndex={0} className="btn btn-ghost">
              {user?.firstName}
            </div>
            <ul className="mt-3 p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
              <li><button onClick={handleLogout}>Logout</button></li>
               <li><button onClick={user.role=='admin'&&<li><NavLink to="/admin">Admin</NavLink></li>}>Admin</button></li>
              {/* {user.role=='admin'&&<li><NavLink to="/admin">Admin</NavLink></li>} */}
            </ul>
          </div>
        </div>
      </nav>

      <!--main content -->

       <div className="container mx-auto p-4">
        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-6">
          {/* New Status Filter */}
          <select 
            className="select select-bordered"
            value={filters.status}
            onChange={(e) => setFilters({...filters, status: e.target.value})}
          >
            <option value="all">All Problems</option>
            <option value="solved">Solved Problems</option>
          </select>

          <select 
            className="select select-bordered"
            value={filters.difficulty}
            onChange={(e) => setFilters({...filters, difficulty: e.target.value})}
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <select 
            className="select select-bordered"
            value={filters.tag}
            onChange={(e) => setFilters({...filters, tag: e.target.value})}
          >
            <option value="all">All Tags</option>
            <option value="array">Array</option>
            <option value="linkedList">Linked List</option>
            <option value="graph">Graph</option>
            <option value="dp">DP</option>
          </select>
        </div>



<!--  value={filters.tag}
        onChange={(e) => setFilters({...filters, tag: e.target.value})}
      >
        <option value="all">All Categories</option>
        <option value="array">Array</option>
        <option value="linkedList">Linked List</option>
        <option value="graph">Graph Theory</option>
        <option value="dp">Dynamic Programming</option>
      </select> -->

<!--  <select 
        className="w-full px-4 py-3 bg-gradient-to-r from-white to-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-200 focus:border-blue-300 transition-all cursor-pointer text-gray-800 shadow-lg group-hover:[transform:translateZ(30px)] group-hover:shadow-[0_15px_35px_rgba(59,130,246,0.15)] duration-500"
        value={filters.difficulty}
        onChange={(e) => setFilters({...filters, difficulty: e.target.value})}
      >
        <option value="all">All Levels</option>
        <option value="easy" className="text-green-600 font-medium">Easy</option>
        <option value="medium" className="text-yellow-600 font-medium">Medium</option>
        <option value="hard" className="text-red-600 font-medium">Hard</option>
      </select> -->
