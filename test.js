/**
 * Simple utility functions for user management
 */

/**
   * Retrieve user data for the given user ID.
   * @param {string|number} userId - The user identifier used to fetch the user record.
   * @returns {Object} The parsed user data returned by the API.
   */
async function fetchUser(userId) {
    const response = await fetch(`https://api.example.com/users/${userId}`);
    const data = await response.json();
    return data;
  }
  
  /**
   * Compute the age in years for a person with the given birthdate.
   * @param {string|Date} birthdate - A date string or Date object representing the person's birthdate (any value accepted by the Date constructor).
   * @returns {number} The age in whole years as of the current date.
   */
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
  
  /**
   * Determine whether a string matches a basic email address pattern.
   * @param {string} email - The input string to validate as an email address.
   * @returns {boolean} `true` if the string matches the pattern for a simple email address, `false` otherwise.
   */
  function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }
  
  /**
   * Produce a display name from first and last names.
   * @param {string} firstName - First name; may be falsy (null/undefined/empty).
   * @param {string} lastName - Last name; may be falsy (null/undefined/empty).
   * @returns {string} The formatted display name: `"Anonymous"` if both names are missing, otherwise the trimmed combination of first and last name.
   */
  function formatDisplayName(firstName, lastName) {
    if (!firstName && !lastName) {
      return "Anonymous";
    }
    return `${firstName || ""} ${lastName || ""}`.trim();
  }
  
  /**
   * Selects users whose `status` is "active".
   * @param {Array<Object>} users - Array of user objects; each object is expected to have a `status` property.
   * @returns {Array<Object>} An array containing only the users with `status` equal to `"active"`.
   */
  function getActiveUsers(users) {
    const activeUsers = [];
    for (let i = 0; i < users.length; i++) {
      if (users[i].status === "active") {
        activeUsers.push(users[i]);
      }
    }
    return activeUsers;
  }
  
  /**
   * Sorts an array of user objects in place by their `name` property using locale-aware comparison.
   * @param {Array<Object>} users - Array of user objects; each object must have a `name` string property.
   * @returns {Array<Object>} The same input array sorted in ascending order by `name`.
   */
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
  