// tailwind-dracula is a plugin factory taking (prefix, hard), and CSS `@plugin`
// cannot pass it arguments, so call it here.
module.exports = require('tailwind-dracula')('dracula', true);
