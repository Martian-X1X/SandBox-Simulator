-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 10, 2025 at 12:43 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `device_simulator`
--

-- --------------------------------------------------------

--
-- Table structure for table `devices`
--

CREATE TABLE `devices` (
  `id` int(11) NOT NULL,
  `type` varchar(50) NOT NULL,
  `name` varchar(100) NOT NULL,
  `settings` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`settings`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `presets`
--

CREATE TABLE `presets` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `devices` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`devices`)),
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `presets`
--

INSERT INTO `presets` (`id`, `name`, `devices`, `created_at`) VALUES
(5, 'chk1', '[{\"type\":\"light\",\"name\":\"Light\",\"settings\":{\"power\":true,\"brightness\":30,\"colorTemp\":\"pink\",\"speed\":0},\"x\":505,\"y\":164}]', '2025-11-09 06:29:47'),
(6, 'chk2', '[{\"type\":\"light\",\"name\":\"Light\",\"settings\":{\"power\":true,\"brightness\":73,\"colorTemp\":\"cool\",\"speed\":0},\"x\":328,\"y\":189}]', '2025-11-09 06:31:52'),
(7, 'chk3', '[{\"type\":\"light\",\"name\":\"Light\",\"settings\":{\"power\":true,\"brightness\":52,\"colorTemp\":\"warm\",\"speed\":0},\"x\":263,\"y\":137}]', '2025-11-09 06:33:20'),
(8, 'fna chk1', '[{\"type\":\"fan\",\"name\":\"Fan\",\"settings\":{\"power\":true,\"brightness\":0,\"colorTemp\":\"neutral\",\"speed\":78},\"x\":272,\"y\":66}]', '2025-11-09 06:34:15'),
(9, 'fan chk5', '[{\"type\":\"fan\",\"name\":\"Fan\",\"settings\":{\"power\":true,\"brightness\":0,\"colorTemp\":\"neutral\",\"speed\":14},\"x\":493,\"y\":182}]', '2025-11-09 06:37:49'),
(10, 'LF1', '[{\"type\":\"light\",\"name\":\"Light\",\"settings\":{\"power\":true,\"brightness\":10,\"colorTemp\":\"cool\",\"speed\":0},\"x\":136.11111450195312,\"y\":84},{\"type\":\"fan\",\"name\":\"Fan\",\"settings\":{\"power\":true,\"brightness\":0,\"colorTemp\":\"neutral\",\"speed\":50},\"x\":949.1111145019531,\"y\":187}]', '2025-11-09 07:55:22'),
(11, 'Fan Final', '[{\"type\":\"fan\",\"name\":\"Fan\",\"settings\":{\"power\":true,\"brightness\":0,\"colorTemp\":\"neutral\",\"speed\":90},\"x\":208.11111450195312,\"y\":165}]', '2025-11-09 08:08:06'),
(12, 'validation check', '[{\"type\":\"light\",\"name\":\"Light\",\"settings\":{\"power\":true,\"brightness\":70,\"colorTemp\":\"cool\",\"speed\":0},\"x\":282.1111145019531,\"y\":172},{\"type\":\"fan\",\"name\":\"Fan\",\"settings\":{\"power\":true,\"brightness\":0,\"colorTemp\":\"neutral\",\"speed\":98},\"x\":986.1111145019531,\"y\":238}]', '2025-11-10 11:22:37');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `devices`
--
ALTER TABLE `devices`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `presets`
--
ALTER TABLE `presets`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `devices`
--
ALTER TABLE `devices`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `presets`
--
ALTER TABLE `presets`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
