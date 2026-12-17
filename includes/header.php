<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Eric Qwarshie Logosu | Portfolio</title>
    <link rel="stylesheet" href="style.css">
</head>
<body class="<?php echo isset($page_class) ? $page_class : ''; ?>" style="margin:0; padding-top:68px;">

<canvas id="bgCanvas" style="position:fixed; top:0; left:0; width:100%; height:100%; z-index:0; pointer-events:none; display:block;"></canvas>

<header class="site-header" style="position:fixed; top:0; left:0; right:0; z-index:100;">
    <nav class="navbar">
        <a href="index.php" class="logo">Eric Qwarshie Logosu</a>

        <button class="nav-toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false">&#9776;</button>

        <ul class="nav-links" id="navLinks">
            <li><a href="index.php">Home</a></li>
            <li><a href="about.php">About</a></li>
            <li><a href="skills.php">Skills</a></li>
            <li><a href="projects.php">Projects</a></li>
            <li><a href="contact.php">Contact</a></li>
        </ul>
    </nav>
</header>

<main>