/**
 * Simple utility functions for user management
 */

// Fetch user data from API
async function fetchUser(userId) {
    const response = await fetch(`https://api.example.com/users/${userId}`);
    const data = await response.json();
    return data;
  }
  
  // Calculate user age from birthdate
  function calculateAge(birthdate) {
    const today = new Date();
    const birth = new Date(birthdate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  }
  
  // Validate email format
  function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }
  
  // Format user display name
  function formatDisplayName(firstName, lastName) {
    if (!firstName && !lastName) {
      return "Anonymous";
    }
    return `${firstName || ""} ${lastName || ""}`.trim();
  }
  
  // Filter active users from list
  function getActiveUsers(users) {
    const activeUsers = [];
    for (let i = 0; i < users.length; i++) {
      if (users[i].status === "active") {
        activeUsers.push(users[i]);
      }
    }
    return activeUsers;
  }
  
  // Sort users by name
  function sortUsersByName(users) {
    return users.sort((a, b) => a.name.localeCompare(b.name));
  }
  
  module.exports = {
    fetchUser,
    calculateAge,
    isValidEmail,
    formatDisplayName,
    getActiveUsers,
    sortUsersByName,
  };
  