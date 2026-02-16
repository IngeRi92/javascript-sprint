function convert2DArrayToObjectArray(data){
    return data.map(({ key, value }) => ({ [key]: value }));
}

function convertArrayOfObjectsToStrings(objects) {
  return objects.map((obj) => {
    const entries = Object.entries(obj);
    const parts = entries.map(([key, value]) => {
      const capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
      return `${capitalizedKey}: ${value}`;
    });
    return parts.join(", ");
  });
}

function concatenateStrings(strings, maxLength) {
  return strings.map((str) => {
    if (str.length > maxLength) {
      return str.slice(0, maxLength) + "...";
    } else {
      return str;
    }
  });
}