console.log("let's start the Backend");

// Slugify : Remove Unwanted Spaces From URL

var slugify = require('slugify')

a = slugify('Code Ninja')
console.log(a)       // OP : Code-Ninja

// if you prefer something other than '-' as separator
b = slugify('Code Ninja By Sarv', '_')
console.log(b)       // OP : Code_Ninja_By_Sarv

c = slugify('Code by $3456#@') 
console.log(c)       // OP: Code-by-dollar3456@

d = slugify('slug Me', {
  replacement: '-',  // replace spaces with replacement character, defaults to `-`
  remove: undefined, // remove characters that match regex, defaults to `undefined`
  lower: false,      // convert to lower case, defaults to `false`
  strict: false,     // strip special characters except replacement, defaults to `false`
  locale: 'vi',      // language code of the locale to use
  trim: true         // trim leading and trailing replacement chars, defaults to `true`
})
console.log(d)
