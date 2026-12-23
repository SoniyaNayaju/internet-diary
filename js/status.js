function getStatusMeaning(code) {
  if (code === 200) {
    return "Success! The server received and processed your request.";
  } else if (code === 301) {
    return "Moved permanently! This page has a new address.";
  } else if (code === 401) {
    return "Unauthorized! You need to log in first.";
  } else if (code === 403) {
    return "Forbidden! You don't have permission to access this page.";
  } else if (code === 404) {
    return "Not found! The requested page doesn't exist.";
  } else {
    return "Unknown status code. We don't have an explanation for this code yet.";
  }
}

console.log(getStatusMeaning(200));