

**Aether Systems: Engineering Style Guide**

## **1\. Core Philosophy**

Our goal is **readability over cleverness.** Code is read much more often than it is written.

* **Be Explicit:** Favor clear naming over concise, cryptic syntax.  
* **Be Consistent:** Follow the existing patterns in the file you are editing.  
* **Be Direct:** Avoid deep nesting. If you find yourself four levels deep in if statements, it’s time to refactor.

## ---

**2\. General Formatting**

Regardless of the language, these rules apply across all Aether repositories.

| Rule | Specification |
| :---- | :---- |
| **Indentation** | **2 Spaces.** No hard tabs. |
| **Line Length** | Soft limit at **80 chars**, hard limit at **120 chars**. |
| **End of File** | All files must end with a single newline. |
| **Quotes** | Use **Single Quotes** ' unless the language/format requires double. |

## ---

**3\. Naming Conventions**

### **Variables & Functions**

* Use camelCase for variables and functions.  
* Use PascalCase for Classes and Types.  
* Use SCREAMING\_SNAKE\_CASE for global constants.

### **Boolean Clarity**

Booleans should always carry a prefix that implies a True/False state:

* isActive (instead of active)  
* hasPermission (instead of permission)  
* shouldRender

## ---

**4\. Documentation & Comments**

### **The "Why" vs. The "What"**

Don’t tell us *what* the code is doing—we can read the code. Tell us **why** it’s doing it.

**Bad:** // Increment i by 1

**Good:** // Offset required to skip the header row in the CSV

### **JSDoc / Docstrings**

All public-facing functions must include a standardized block:

JavaScript

/\*\*  
 \* Calculates the lunar trajectory for a given mass.  
 \* @param {number} mass \- The weight of the vessel in kg.  
 \* @param {boolean} isAtmospheric \- Whether the vessel is within the ozone.  
 \* @returns {Promise\<Vector\>} The calculated path.  
 \*/

## ---

**5\. Programming Patterns**

### **Early Returns**

Avoid the "Arrow Shape" in your code. Return as early as possible to keep the main logic at the lowest indentation level.

**Preferred Approach:**

JavaScript

function processData(data) {  
  if (\!data) return null;  
  if (data.isInvalid) throw new Error('Invalid data');

  // Main logic starts here  
  return data.map(item \=\> item.value);  
}

### **Modern Syntax**

* **JS/TS:** Use const by default. Use let only if reassignment is necessary. Never use var.  
* **Async:** Use async/await over raw .then() chains for better error stack traces.

## ---

**6\. Git Workflow**

To keep our history clean, we follow a strict naming convention for branches:

* feat/ : New features  
* fix/ : Bug fixes  
* docs/ : Documentation changes  
* refactor// : Code changes that neither fix a bug nor add a feature

**Commit Message Format:** feat(auth): add OAuth2 support for Google login

## ---

**7\. Tooling**

All Aether projects must include:

1. **Prettier:** For automated formatting.  
2. **ESLint/Linter:** For catching logic errors.  
3. **Husky:** To run linting checks on pre-commit.

---

**Would you like me to generate a specific .eslintrc or prettierrc configuration file based on these rules?**