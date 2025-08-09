-- phpMyAdmin SQL Dump
-- version 5.2.2-1.fc42
-- https://www.phpmyadmin.net/
--
-- Hôte : localhost
-- Généré le : sam. 09 août 2025 à 10:36
-- Version du serveur : 10.11.11-MariaDB
-- Version de PHP : 8.4.10

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `crud_contact`
--

-- --------------------------------------------------------

--
-- Structure de la table `contact_db`
--

CREATE TABLE `contact_db` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `contact` varchar(45) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_swedish_ci;

--
-- Déchargement des données de la table `contact_db`
--

INSERT INTO `contact_db` (`id`, `name`, `email`, `contact`) VALUES
(4, 'abakar', 'abakar@gmail.com', '081234567890'),
(6, 'moussa Xart', 'moussa@gmail.com', '2345678756565'),
(7, 'Abakar ousmane', 'abakarousmaneabakar50@gmail.com', '9999999999999'),
(8, 'Ali', 'ali@gmail.com', '2345678999'),
(9, 'Mouctar', 'mouctar@gmail.com', '3646637463637'),
(11, 'Seina', 'seina@gmail.com', '12344543');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `contact_db`
--
ALTER TABLE `contact_db`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `contact_db`
--
ALTER TABLE `contact_db`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
