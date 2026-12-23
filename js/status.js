function getStatusMeaning(code) {
  if (code === 200) {
    return "The request was successful.";
  } else if (code === 301) {
    return "The page has permanently moved.";
  } else if (code === 401) {
    return "You need to log in to access this.";
  } else if (code === 403) {
    return "You are not allowed to access this page.";
  } else if (code === 404) {
    return "The requested page was not found.";
  } else {
    return "Unknown status code.";
  }
}

console.log(getStatusMeaning(200));
