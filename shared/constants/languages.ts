import { LanguageConfig } from '../types/compiler';

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  {
    id: 'python',
    name: 'Python',
    pistonLanguage: 'python',
    version: '3.10.0',
    monacoLanguage: 'python',
    extension: 'py',
    icon: 'Py',
    color: '#3776AB',
    starterCode: `# Online Python Compiler
# Write code here and click Run or press Ctrl + Enter

def greet(name: str) -> str:
    return f"Hello, {name}! Welcome to Modern Online Compiler."

def main():
    print(greet("Programmer"))
    
    # Calculate sum of numbers 1 to 5
    numbers = [1, 2, 3, 4, 5]
    total = sum(numbers)
    print(f"Sum of {numbers} is {total}")

if __name__ == "__main__":
    main()
`
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    pistonLanguage: 'javascript',
    version: '18.15.0',
    monacoLanguage: 'javascript',
    extension: 'js',
    icon: 'JS',
    color: '#F7DF1E',
    starterCode: `// Online JavaScript Compiler
// Write code here and click Run or press Ctrl + Enter

function greet(name) {
    return \`Hello, \${name}! Welcome to Modern Online Compiler.\`;
}

function main() {
    console.log(greet("Programmer"));
    
    const numbers = [1, 2, 3, 4, 5];
    const total = numbers.reduce((acc, curr) => acc + curr, 0);
    console.log(\`Sum of [\${numbers.join(', ')}] is \${total}\`);
}

main();
`
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    pistonLanguage: 'typescript',
    version: '5.0.3',
    monacoLanguage: 'typescript',
    extension: 'ts',
    icon: 'TS',
    color: '#3178C6',
    starterCode: `// Online TypeScript Compiler
// Write code here and click Run or press Ctrl + Enter

interface User {
    id: number;
    name: string;
    role: string;
}

function printUserInfo(user: User): void {
    console.log(\`User #\${user.id}: \${user.name} (\${user.role})\`);
}

const currentUser: User = {
    id: 101,
    name: "Alex Programmer",
    role: "Full-Stack Engineer"
};

printUserInfo(currentUser);
`
  },
  {
    id: 'c',
    name: 'C',
    pistonLanguage: 'c',
    version: '10.2.0',
    monacoLanguage: 'c',
    extension: 'c',
    icon: 'C',
    color: '#A8B9CC',
    starterCode: `// Online C Compiler
// Write code here and click Run or press Ctrl + Enter

#include <stdio.h>

int main() {
    printf("Hello, Programmer! Welcome to Modern Online Compiler.\\n");
    
    int a = 15;
    int b = 27;
    int sum = a + b;
    
    printf("%d + %d = %d\\n", a, b, sum);
    return 0;
}
`
  },
  {
    id: 'cpp',
    name: 'C++',
    pistonLanguage: 'cpp',
    version: '10.2.0',
    monacoLanguage: 'cpp',
    extension: 'cpp',
    icon: 'C++',
    color: '#00599C',
    starterCode: `// Online C++ Compiler
// Write code here and click Run or press Ctrl + Enter

#include <iostream>
#include <vector>
#include <numeric>

int main() {
    std::cout << "Hello, Programmer! Welcome to Modern Online Compiler." << std::endl;
    
    std::vector<int> numbers = {10, 20, 30, 40, 50};
    int sum = std::accumulate(numbers.begin(), numbers.end(), 0);
    
    std::cout << "Vector Sum: " << sum << std::endl;
    return 0;
}
`
  },
  {
    id: 'java',
    name: 'Java',
    pistonLanguage: 'java',
    version: '15.0.2',
    monacoLanguage: 'java',
    extension: 'java',
    icon: 'Java',
    color: '#ED8B00',
    starterCode: `// Online Java Compiler
// Write code here and click Run or press Ctrl + Enter

public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Programmer! Welcome to Modern Online Compiler.");
        
        int[] numbers = {5, 10, 15, 20};
        int sum = 0;
        for (int num : numbers) {
            sum += num;
        }
        
        System.out.println("Sum of array elements: " + sum);
    }
}
`
  }
];

export const DEFAULT_LANGUAGE = SUPPORTED_LANGUAGES[0]; // Python

export function getLanguageById(id: string): LanguageConfig {
  return SUPPORTED_LANGUAGES.find((lang) => lang.id === id) || DEFAULT_LANGUAGE;
}
