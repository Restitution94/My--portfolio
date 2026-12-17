<?php
// ----- Your projects: edit this list, or copy a block to add a new project -----
$projects = [
    [
        'title'        => 'Rest-Buy-Sell-Commence',
        'description'  => 'The Buy and Sell Web Application is an online marketplace that allows users to buy and sell products through a website. The system provides a platform where sellers can register, upload products for sale, and manage their listings, while buyers can browse available products, view product details, and contact sellers or place orders.',
        'technologies' => ['HTML', 'CSS', 'JavaScript'],
        'image'        => 'assets/images/project1.jpg',
        'link'         => '#',
        'link_text'    => 'View Project'
    ],
    [
        'title'        => 'Project Two Title',
        'description'  => 'Describe your second project here. Mention what problem it solves.',
        'technologies' => ['PHP', 'MySQL', 'Bootstrap'],
        'image'        => 'assets/images/project2.jpg',
        'link'         => '#',
        'link_text'    => 'View Project'
    ],
    [
        'title'        => 'Project Three Title',
        'description'  => 'Describe your third project here.',
        'technologies' => ['PHP', 'MySQL'],
        'image'        => 'assets/images/project3.jpg',
        'link'         => '',
        'link_text'    => ''
    ]
];

?>
<?php include 'includes/header.php'; ?>
<?php $page_class = 'has-bg'; ?>
<section class="page-section">
    <h2 class="section-title">My Projects</h2>

    <div class="project-grid">
        <?php foreach ($projects as $project): ?>
            <div class="project-card">

                <?php if (file_exists($project['image'])): ?>
                    <img src="<?php echo $project['image']; ?>" alt="<?php echo $project['title']; ?> screenshot">
                <?php else: ?>
                    <div class="project-placeholder">No screenshot yet</div>
                <?php endif; ?>

                <div class="project-body">
                    <h3><?php echo $project['title']; ?></h3>
                    <p><?php echo $project['description']; ?></p>

                    <div class="tech-tags">
                        <?php foreach ($project['technologies'] as $tech): ?>
                            <span class="tag"><?php echo $tech; ?></span>
                        <?php endforeach; ?>
                    </div>

                    <?php if ($project['link'] !== ''): ?>
                        <a href="<?php echo $project['link']; ?>" class="btn btn-small"><?php echo $project['link_text']; ?></a>
                    <?php endif; ?>
                </div>

            </div>
        <?php endforeach; ?>
    </div>
</section>

<?php include 'includes/footer.php'; ?>