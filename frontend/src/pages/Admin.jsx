import React, { useState } from 'react';
import { Plus, Edit, Trash2, Home, RefreshCw, Zap,Video } from 'lucide-react';
import { NavLink } from 'react-router';

function Admin() {
  const [selectedOption, setSelectedOption] = useState(null);

  const adminOptions = [
    {
      id: 'create',
      title: 'Create Problem',
      description: 'Add a new coding problem to the platform',
      icon: Plus,
      color: 'btn-success',
      bgColor: 'bg-success/10',
      route: '/admin/create'
    },
    {
      id: 'update',
      title: 'Update Problem',
      description: 'Edit existing problems and their details',
      icon: Edit,
      color: 'btn-warning',
      bgColor: 'bg-warning/10',
      route: '/admin/update'
    },
    {
      id: 'delete',
      title: 'Delete Problem',
      description: 'Remove problems from the platform',
      icon: Trash2,
      color: 'btn-error',
      bgColor: 'bg-error/10',
      route: '/admin/delete'
    },
    {
      id: 'video',
      title: 'Video Problem',
      description: 'Upload And Delete Videos',
      icon: Video,
      color: 'btn-success',
      bgColor: 'bg-success/10',
      route: '/admin/video'
    }
  ];

  return (
     <div className="min-h-screen bg-base-200 font-sans">
  <div className="container mx-auto px-4 py-10">

    {/* Header */}
    <div className="text-center mb-14">
      <h1
        className="text-5xl md:text-6xl font-extrabold tracking-tight
                   bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
                   bg-clip-text text-transparent
                   drop-shadow-sm mb-4"
      >
        Admin Panel
      </h1>

      <p
        className="text-lg md:text-xl
                   text-base-content/70
                   max-w-xl mx-auto
                   leading-relaxed"
      >
        Manage coding problems on your platform
      </p>
    </div>
           {/* Admin Options Grid */}

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
             {adminOptions.map((option) => {
               const IconComponent = option.icon;
               return (
                 <div
  key={option.id}
  className="
    group card bg-base-100/80 backdrop-blur
    border border-base-300
    shadow-lg
    hover:shadow-[0_20px_40px_rgba(99,102,241,0.25)]
    transition-all duration-300 ease-out
    transform hover:-translate-y-3 hover:scale-[1.02]
    cursor-pointer
    rounded-2xl
  "
>
  <div className="card-body items-center text-center p-8 relative overflow-hidden">

    {/* Gradient Glow on Hover */}
    <div
      className="
        absolute inset-0 opacity-0 group-hover:opacity-100
        bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10
        transition-opacity duration-300
        rounded-2xl
      "
    />

    {/* Icon */}
    <div
      className={`
        ${option.bgColor}
        p-4 rounded-full mb-5
        shadow-md
        transform group-hover:scale-110 group-hover:rotate-6
        transition-all duration-300
      `}
    >
      <IconComponent size={32} className="text-base-content" />
    </div>

    {/* Title */}
    <h2
      className="
        card-title text-2xl font-bold mb-3
        group-hover:text-primary
        transition-colors duration-300
      "
    >
      {option.title}
    </h2>

    {/* Description */}
    <p className="text-base-content/70 mb-8 leading-relaxed">
      {option.description}
    </p>

    {/* Action Button */}
    <div className="card-actions">
      <NavLink
        to={option.route}
        className={`
          btn ${option.color} btn-wide
          shadow-md
          group-hover:shadow-xl
          group-hover:scale-105
          transition-all duration-300
        `}
      >
        {option.title}
      </NavLink>
    </div>
  </div>
</div>

);
  })}
  </div>
  </div>
  </div>
  );
}

export default Admin;