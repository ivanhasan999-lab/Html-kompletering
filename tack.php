<?php
$name = isset($_POST["name"]) ? $_POST["name"] : "Gäst";
$email = isset($_POST["email"]) ? $_POST["email"] : "";
?>
<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tack – Alan Turing Portfolio</title>
  <meta name="description" content="Tack för ditt meddelande.">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/script.js" defer></script>
</head>
<body>
  <header>
    <nav aria-label="Huvudmeny">
      <ul class="nav-list">
        <li class="nav-list__item"><a href="index.html" class="nav-list__link">Om mig</a></li>
        <li class="nav-list__item"><a href="kompetenser.html" class="nav-list__link">Kompetenser</a></li>
        <li class="nav-list__item"><a href="projekt.html" class="nav-list__link">Projekt</a></li>
        <li class="nav-list__item"><a href="utbildning.html" class="nav-list__link">Utbildning</a></li>
        <li class="nav-list__item"><a href="ai.html" class="nav-list__link">AI &amp; Etik</a></li>
        <li class="nav-list__item"><a href="kontakt.html" class="nav-list__link">Kontakt</a></li>
      </ul>
    </nav>
  </header>

  <main>
    <h1 class="page-heading">Tack för ditt meddelande!</h1>
    <p class="page-body">
      Hej <strong><?php echo htmlspecialchars($name); ?></strong>, vi har tagit emot din förfrågan och återkommer via e-post till <?php echo htmlspecialchars($email); ?> inom kort.
    </p>
  </main>

  <footer>
    <p class="site-footer">&copy; 2026 Alan Turing Portfolio</p>
  </footer>
</body>
</html>