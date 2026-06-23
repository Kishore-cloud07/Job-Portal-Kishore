import React, { useState } from 'react';
import './App.css'; 
import { mockJobs } from './data/mockJobs';
import JobCard from './components/JobCard';
import FilterSidebar from './components/FilterSidebar';
import SearchBar from './components/SearchBar';
import Navbar from './components/Navbar'; 
import JobDetailsModal from './components/JobDetailsModal'; 

function App() {
  const [jobs] = useState(mockJobs);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);

  // New state: Array holding IDs of bookmarked jobs
  const [bookmarks, setBookmarks] = useState([]);

  // Toggles adding/removing a job from bookmarks
  const toggleBookmark = (jobId) => {
    if (bookmarks.includes(jobId)) {
      setBookmarks(bookmarks.filter(id => id !== jobId)); // Remove
    } else {
      setBookmarks([...bookmarks, jobId]); // Add
    }
  };

  // Filter Logic
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === "All" || job.role === selectedRole;
    const matchesLocation = selectedLocation === "All" || job.location === selectedLocation;
    return matchesSearch && matchesRole && matchesLocation;
  });

  // Get full job data for any currently bookmarked items to display in the sidebar
  const bookmarkedJobsList = jobs.filter(job => bookmarks.includes(job.id));

  return (
    <div>
      <Navbar />
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      
      <div className="main-container">
        {/* Pass bookmarks down to display them in the sidebar panel */}
        <FilterSidebar 
          selectedRole={selectedRole} setSelectedRole={setSelectedRole}
          selectedLocation={selectedLocation} setSelectedLocation={setSelectedLocation}
          bookmarkedJobs={bookmarkedJobsList}
          onRemoveBookmark={toggleBookmark}
        />
        
        <div className="jobs-list">
          {filteredJobs.length > 0 ? (
            filteredJobs.map(job => (
              <JobCard 
                key={job.id} 
                job={job} 
                onViewDetails={() => setSelectedJob(job)} 
                onToggleBookmark={() => toggleBookmark(job.id)}
                isBookmarked={bookmarks.includes(job.id)}
              />
            ))
          ) : (
            <p style={{ textAlign: 'center', color: '#888', padding: '20px' }}>
              No jobs found matching your criteria.
            </p>
          )}
        </div>
      </div>

      {selectedJob && (
        <JobDetailsModal 
          job={selectedJob} 
          onClose={() => setSelectedJob(null)} 
        />
      )}
    </div>
  );
}

export default App;