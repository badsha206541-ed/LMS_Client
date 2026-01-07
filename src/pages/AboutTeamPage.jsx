import { Mail, Code, Heart } from "lucide-react";
import { Avatar, AvatarFallback } from "../components/ui/Avatar";
import { Badge } from "../components/ui/Badge";
import { teamMembers, technologies } from "../conf/aboutTeams";

export function AboutTeamPage() {
  return (
    <div className="p-4 md:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="flex items-center gap-3 mb-6 md:mb-8">
        <div className="flex-1">
          <h1 className="text-gray-900 dark:text-white mb-1">About Our Team</h1>
          <p className="text-gray-500 dark:text-gray-400">
            Meet the developers behind this library management system
          </p>
        </div>
      </div>

      {/* Project Overview */}
      <div
        className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 
                dark:from-blue-900/30 dark:via-indigo-900/30 dark:to-purple-900/30
                rounded-xl p-6 md:p-8 mb-8 border border-blue-100 dark:border-blue-800"
      >
        <div className="flex items-center gap-3 mb-4">
          <Code className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          <h2 className="text-2xl md:text-3xl text-gray-900 dark:text-white">
            Library Management System
          </h2>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mb-4 max-w-3xl">
          A modern, feature-rich library management system built with
          cutting-edge technologies. Designed to streamline library operations
          with role-based access, real-time updates, and a beautiful dark mode
          interface.
        </p>
        <div className="flex items-center gap-2 text-blue-500 dark:text-blue-100 ">
          <Heart className="w-5 h-5 fill-current" />
          <span>Built with passion and dedication</span>
        </div>
      </div>

      {/* Team Members */}
      <div className="mb-8">
        <h3 className="text-gray-900 dark:text-white mb-6">Our Team</h3>

        {/* Space-between container */}
        <div className="flex flex-wrap justify-between gap-y-6 max-w-[1400px] mx-auto">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="
          group relative h-full flex flex-col
          bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl
          rounded-2xl p-6
          border border-gray-200/60 dark:border-gray-700/60
          transition-all duration-300
          hover:-translate-y-2 hover:shadow-2xl

          w-full
          md:w-[50%]
          lg:w-[30%]
        "
            >
              {/* Top gradient accent */}
              <div
                className="absolute inset-x-0 top-0 h-1 rounded-t-2xl
                     bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"
              />

              {/* Content */}
              <div className="flex flex-col items-center text-center flex-1">
                {/* Avatar */}
                <Avatar
                  className="h-20 w-20 mb-4 ring-4 ring-blue-100 dark:ring-blue-900
                             group-hover:scale-105 transition-transform"
                >
                  {member.url ? (
                    <img src={member.url} alt={member.name} />
                  ) : (
                    <AvatarFallback
                      className={`${member.color} text-xl font-semibold`}
                    >
                      {member.avatar}
                    </AvatarFallback>
                  )}
                </Avatar>

                {/* Name */}
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  {member.name}
                </h4>

                {/* Role */}
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  {member.role}
                </p>

                {/* Specialty */}
                <Badge
                  className="mb-6 px-3 py-1
                       bg-blue-50 dark:bg-blue-900/30
                       text-blue-700 dark:text-blue-400"
                >
                  {member.speciality}
                </Badge>

                {/* Footer / Actions */}
                <div className="flex gap-3 mt-auto">
                  <a
                    href={`mailto:${member.email}`}
                    className="p-2 rounded-full
                         bg-blue-50 dark:bg-blue-900/30
                         hover:bg-blue-100 dark:hover:bg-blue-900/50
                         transition-colors"
                  >
                    <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technologies Used */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 md:p-8 border border-gray-200 dark:border-gray-700 mb-8">
        <h3 className="text-gray-900 dark:text-white mb-6">
          Technologies Used
        </h3>
        <div className="flex flex-wrap gap-3">
          {technologies.map((tech, index) => (
            <Badge
              key={index}
              className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-4 py-2"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </div>

      {/* Features Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h4 className="text-gray-900 dark:text-white mb-4">Key Features</h4>
          <ul className="space-y-3 text-gray-600 dark:text-gray-400">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 dark:text-blue-400">•</span>
              <span>Role-based dashboards (Admin, Librarian, Member)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 dark:text-blue-400">•</span>
              <span>Comprehensive book management system</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 dark:text-blue-400">•</span>
              <span>Real-time book request management</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 dark:text-blue-400">•</span>
              <span>Advanced filtering and search capabilities</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 dark:text-blue-400">•</span>
              <span>Two-factor authentication security</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 dark:text-blue-400">•</span>
              <span>Fully responsive design for all devices</span>
            </li>
          </ul>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h4 className="text-gray-900 dark:text-white mb-4">Project Stats</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg">
              <p className="text-blue-600 dark:text-blue-400 mb-1">
                Components
              </p>
              <p className="text-blue-900 dark:text-blue-300">50+</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg">
              <p className="text-green-600 dark:text-green-400 mb-1">Pages</p>
              <p className="text-green-900 dark:text-green-300">15+</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-lg">
              <p className="text-purple-600 dark:text-purple-400 mb-1">
                Lines of Code
              </p>
              <p className="text-purple-900 dark:text-purple-300">10,000+</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-lg">
              <p className="text-orange-600 dark:text-orange-400 mb-1">
                Dev Hours
              </p>
              <p className="text-orange-900 dark:text-orange-300">200+</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 md:p-8 border border-gray-200 dark:border-gray-700 text-center">
        <h3 className="text-gray-900 dark:text-white mb-4">Get in Touch</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
          Have questions or feedback about this library management system? We'd
          love to hear from you! Reach out to any team member or contact us at:
        </p>
        <a
          href="mailto:team@library-system.com"
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
        >
          <Mail className="w-5 h-5" />
          lms@employdemysolutions.com
        </a>
      </div>
    </div>
  );
}
