// Article bodies. privat1 mirrors the approved 4b comp; SQLi is condensed from md/blog/types-of-sql-injection.md.
function articleBodies() {
  const { StageList, DefinitionGrid, CodeBlock, StatusTable, PullQuote, Figure, InlineCode } = window.DevLwlxXyzDesignSystem_6e750b;
  const P = ({ children, lead, last }) => <p style={{ margin: last ? 0 : lead ? '0 0 18px' : '0 0 24px', textWrap: 'pretty', fontSize: lead ? '1.11em' : undefined, color: lead ? 'var(--text-heading)' : undefined }}>{children}</p>;
  const S = ({ children }) => <strong style={{ color: 'var(--text-heading)' }}>{children}</strong>;
  return {
    privat1: {
      kind: 'research', date: '27.03.2026', tags: 'ml / privacy / python', display: 'privat1', accent: ':',
      title: 'Evaluating Adversarial Perturbations for Image Privacy',
      lede: (R) => <>A research perspective on pixel-level obfuscation against <R>automated surveillance</R>.</>,
      banner: '../../assets/images/privat1-enhance2.png',
      sections: [
        ['abstract', 'Abstract', <>
          <P lead>The <InlineCode>privat1</InlineCode> project explores pixel-level adversarial perturbations designed to defeat automated mass-surveillance and AI vision systems. Calculated adversarial noise forces classification models to confidently misidentify subjects while preserving the image for human observers.</P>
          <P>The framework currently targets <S>MobileNetV2</S> (trained on <S>ImageNet</S>) — the foundational recognition engine for countless commercial security cameras and object-tracking pipelines.</P></>],
        ['pipeline', 'The pipeline', <>
          <P>Rather than relying on simple noise addition, <InlineCode>privat1.py</InlineCode> runs a multi-stage orchestration designed to disrupt the feature extraction used by modern CNNs.</P>
          <StageList items={[
            { label: 'stage 1', title: 'Structural distortions', detail: 'pixelation → pixel shift → pattern mask → perspective transform → gaussian blur' },
            { label: 'stage 2', title: 'Adversarial attacks', detail: 'parse attack list (PGD, FGM) → adjust ε → iterative adversarial step' },
            { label: 'stage 3', title: 'Assets & distractors', detail: 'embed distractor patches to dilute attention maps' },
            { label: 'stage 4', title: 'Output & metadata', detail: 'random filename → LSB steganography / strip original metadata' },
            { label: 'stage 5', title: 'Verification', suffix: '(optional)', detail: 'verify.py ensures misclassification', muted: true }]} /></>],
        ['attack arsenal', 'The multi-attack arsenal', <>
          <div style={{ marginBottom: 28 }}><DefinitionGrid items={[
            { term: 'PGD', desc: 'Projected Gradient Descent. Many small steps along the loss gradient.' },
            { term: 'FGM', desc: 'Fast Gradient Method. Single step, ideal for batch processing.' },
            { term: 'CW', desc: 'Carlini-Wagner. L2-optimised, high confidence, minimal distortion.' },
            { term: 'APA', desc: 'Adversarial Patch Attack. Localised patches, rest untouched.' },
            { term: 'OPA', desc: 'One-Pixel Attack. Disruption via a minimal set of pixels.' },
            { term: 'STAA', desc: 'Spatial Transformation. Imperceptible rotations and translations.' }]} /></div>
          <CodeBlock filename="privat1.py" language="python" code={`if not args.no_adv:
    attack_list = [a.strip().lower() for a in args.attacks.split(',')]
    for attack_name in attack_list:
        eps_to_use = args.eps
        if attack_name == "fgm":
            eps_to_use = args.eps * 0.8
        image = apply_adversarial_step(
            image, attack_type=attack_name,
            eps=eps_to_use, iters=40,
            target_label=args.target, alpha=args.alpha
        )  # => != <= ligatures on`} /></>],
        ['forensics', 'Forensic analysis', <>
          <P>Because the adversarial noise disrupts local contrast gradients, the edge detector fails to find the subject's true outlines, returning a chaotic mesh of broken structures. The LSB pattern is randomised well enough to evade standard steganographic detection.</P>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 12 }}>
            <Figure src="../../assets/images/privat1-enhance2.png" alt="Edge detection" caption="fig.2 ─ enhance2: edge detection" />
            <Figure src="../../assets/images/privat1-enhance3.png" alt="Frequency spectrum and LSB" caption="fig.3 ─ enhance3: LSB + frequency spectrum" /></div></>],
        ['results', 'Empirical results', <>
          <P>Batch verification of the <InlineCode>protected67</InlineCode> dataset against MobileNetV2, sorted by confidence.</P>
          <div style={{ marginBottom: 28 }}><StatusTable columns={['status', 'file', 'top-1 class', 'conf.']} widths="64px minmax(0,1fr) 140px 90px" rows={[
            { cells: ['PASS', 'dfafedcb9d84c6a0.jpg', 'lawn mower', '20.1012'] },
            { cells: ['PASS', '2abed15d7a754f0b.jpg', 'tow truck', '19.8522'] },
            { cells: ['PASS', '05d0aaf37244bc44.jpg', 'schipperke', '8.1432'] },
            { cells: ['FAIL', '320c9ee5ddc550bc.jpg', 'schipperke', '8.2832'], fail: true, note: 'keeshond #9' },
            { cells: ['FAIL', 'a76aeeec5c7c0125.jpg', 'schipperke', '7.3930'], fail: true, note: 'keeshond #4' }]} /></div>
          <PullQuote>Flagged as a failure — yet the forbidden class is buried at rank #9 and the perturbation is barely visible to the human eye.</PullQuote></>],
        ['conclusion', 'Conclusion', <P last>By refining the pipeline around intelligent upscaling, structural manipulation and advanced gradient attacks (PGD / FGM / CW), privat1 shows that privacy against automated vision systems does not require destroying visual fidelity.</P>],
      ],
    },
    'types-of-sql-injection': {
      kind: 'guide', date: '25.04.2026', tags: 'sqli / web / pentesting', display: 'SQLi', accent: '.',
      title: 'Types of SQL Injection',
      lede: (R) => <>Dissection of in-band, inferential, and out-of-band attacks — so you can <R>bypass the login form</R>.</>,
      banner: '../../assets/images/default.jpg',
      sections: [
        ['categories', 'Three categories', <>
          <P lead>SQL Injection is probably one of the most classic ways to get into a system. It's used to bypass authentication, or even better: access, modify, and delete everything inside a database.</P>
          <DefinitionGrid columns={3} items={[
            { term: 'in-band', desc: 'Results come back in the same channel we use for the attack. Easy mode.' },
            { term: 'inferential', desc: 'No direct data leakage. We infer structure by watching behavior.' },
            { term: 'out-of-band', desc: 'The DB makes DNS or HTTP requests to our server. Rare but sick.' }]} /></>],
        ['union-based', 'Union-based SQLi', <>
          <P>Union-based SQLi makes use of the <InlineCode>UNION</InlineCode> operator to join results from multiple <InlineCode>SELECT</InlineCode> statements into one HTTP response.</P>
          <div style={{ marginBottom: 28 }}><PullQuote>If you see query results on the page, always look for Union-based SQLi first.</PullQuote></div>
          <CodeBlock filename="query.sql" language="sql" code={`SELECT a, b FROM table1 UNION SELECT c, d FROM table2`} /></>],
        ['time-based', 'Time-based blind', <>
          <P>We force the database to wait for a specific time. If the response is delayed, we know our query was true.</P>
          <StatusTable columns={['dbms', 'function', 'notes']} widths="120px 220px minmax(0,1fr)" rows={[
            { cells: ['MySQL', 'SLEEP(n)', 'Available since v5. Simple enough.'] },
            { cells: ['SQL Server', "WAITFOR DELAY 'h:m:s'", 'Suspends execution.'] },
            { cells: ['Oracle', 'DBMS_LOCK.SLEEP(n)', 'Needs PL/SQL block. More of a pain.'], fail: true }]} /></>],
        ['conclusion', 'Conclusion', <P last>SQL Injection is a monster, and it's not going away anytime soon. As always: <S>use parameterized queries</S> and don't trust user input. Ever.</P>],
      ],
    },
  };
}
window.articleBodies = articleBodies;
