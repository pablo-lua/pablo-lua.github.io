```bash
#!/usr/bin/env bash
# Uma linha longa para experimentar a quebra de linha e a rolagem horizontal.
cargo install --locked --git https://github.com/getzola/zola --root "$HOME/.local" --force
```
```bat
@echo off
set "nome=mundo"
echo Ola, %nome%!
dir /b *.md
```
```blood
A documentação e a sintaxe da Blood ainda não foram publicadas.
O exemplo e o realce serão adicionados quando estiverem disponíveis.
```
```c
#include <stdio.h>

int main(void) {
    printf("Olá, mundo!\n");
    return 0;
}
```
```csharp
using System;

string nome = "mundo";
Console.WriteLine($"Olá, {nome}!");
```
```cpp
#include <iostream>
#include <string>

int main() {
    std::string nome = "mundo";
    std::cout << "Olá, " << nome << "!\n";
}
```
```css
.nota {
  color: var(--color-ink);
  background: var(--color-paper);
  border: 1px solid var(--color-line);
}
```
```go
package main

import "fmt"

func main() {
    fmt.Println("Olá, mundo!")
}
```
```html
<article class="nota">
  <h2>Uma ideia de cada vez</h2>
  <p>Um exemplo de conteúdo semântico para o laboratório.</p>
</article>
```
```javascript
const saudacao = (nome) => `Olá, ${nome}!`;
console.log(saudacao("mundo"));
```
```json
{
  "titulo": "Laboratório",
  "temas": ["claro", "escuro"],
  "publicado": true
}
```
```kotlin
fun main() {
    val nome = "mundo"
    println("Olá, $nome!")
}
```
```lua
local function saudacao(nome)
  return "Olá, " .. nome .. "!"
end

print(saudacao("mundo"))
```
```php
<?php
function saudacao(string $nome): string {
    return "Olá, $nome!";
}
echo saudacao("mundo");
```
```powershell
$nome = "mundo"
Write-Output "Olá, $nome!"
Get-ChildItem | Where-Object { $_.Extension -eq ".md" }
```
```python
def saudacao(nome: str) -> str:
    return f"Olá, {nome}! Seja bem-vindo ao laboratório."

print(saudacao("mundo"))
```
```r
notas <- c(7.5, 8.0, 9.0)
media <- mean(notas)
print(paste("Média:", media))
```
```ruby
def saudacao(nome)
  "Olá, #{nome}!"
end

puts saudacao("mundo")
```
```rust
fn main() {
    let mensagem = "Este exemplo é propositalmente comprido para demonstrar como a quebra de linha funciona em trechos de código, mesmo em telas pequenas.";
    println!("{mensagem}");
}
```
```sql
SELECT categoria, COUNT(*) AS total
FROM artigos
WHERE publicado = TRUE
GROUP BY categoria
ORDER BY total DESC;
```
```swift
let nome = "mundo"
print("Olá, \(nome)!")
```
```toml
title = "Caderno de ideias"
published = true
tags = ["código", "experimentos"]
```
```typescript
interface Nota { titulo: string; publicada: boolean }
const nota: Nota = { titulo: "Primeira ideia", publicada: true };
console.log(nota.titulo);
```
```xml
<?xml version="1.0" encoding="UTF-8"?>
<caderno idioma="pt-br">
  <artigo publicado="true">
    <titulo>Uma ideia de cada vez</titulo>
    <etiqueta>Experimentos</etiqueta>
  </artigo>
</caderno>
```
```yaml
titulo: Caderno de ideias
publicado: true
etiquetas:
  - código
  - experimentos
```
