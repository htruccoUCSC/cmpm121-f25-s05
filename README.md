# Smells

## Mysterious Name

All the variable names sucked and were super mysterious.
Refactored using Rename Variable chaning all variable names to more descriptive ones.

## Long function

The entire program is contained in a setup function.
Refactored using Remove Middle Man.

## Speculative Generality

The code was unnecessarily requiring the long function by checking if values were null and returning if they were.
Refactored using Inline Function (Kind of just added ! after variable declerations)
