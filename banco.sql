CREATE DATABASE ControleEstoque;

USE ControleEstoque;

CREATE TABLE Produtos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50),
    quantidade INT NOT NULL,
    preco DECIMAL(10,2)
);

INSERT INTO Produtos (nome, categoria, quantidade, preco)
VALUES
('Mouse Gamer', 'Periféricos', 20, 89.90),
('Teclado Mecânico', 'Periféricos', 15, 249.90),
('Monitor 24"', 'Monitores', 8, 799.90);