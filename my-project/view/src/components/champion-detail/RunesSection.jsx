import styles from '../../pages/ChampionDetailPage.module.css';

const RUNE_TREES = {
  Precision: [
    [
      ['Press the Attack', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Precision/PressTheAttack/PressTheAttack.png'],
      ['Lethal Tempo', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Precision/LethalTempo/LethalTempoTemp.png'],
      ['Fleet Footwork', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Precision/FleetFootwork/FleetFootwork.png'],
      ['Conqueror', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Precision/Conqueror/Conqueror.png'],
    ],
    [
      ['Absorb Life', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Precision/AbsorbLife/AbsorbLife.png'],
      ['Triumph', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Precision/Triumph.png'],
      ['Presence of Mind', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Precision/PresenceOfMind/PresenceOfMind.png'],
    ],
    [
      ['Legend: Alacrity', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Precision/LegendAlacrity/LegendAlacrity.png'],
      ['Legend: Haste', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Precision/LegendHaste/LegendHaste.png'],
      ['Legend: Bloodline', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Precision/LegendBloodline/LegendBloodline.png'],
    ],
    [
      ['Coup de Grace', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Precision/CoupDeGrace/CoupDeGrace.png'],
      ['Cut Down', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Precision/CutDown/CutDown.png'],
      ['Last Stand', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Sorcery/LastStand/LastStand.png'],
    ],
  ],
  Inspiration: [
    [
      ['Glacial Augment', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Inspiration/GlacialAugment/GlacialAugment.png'],
      ['Unsealed Spellbook', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Inspiration/UnsealedSpellbook/UnsealedSpellbook.png'],
      ['First Strike', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Inspiration/FirstStrike/FirstStrike.png'],
    ],
    [
      ['Hextech Flashtraption', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Inspiration/HextechFlashtraption/HextechFlashtraption.png'],
      ['Magical Footwear', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Inspiration/MagicalFootwear/MagicalFootwear.png'],
      ['Cash Back', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Inspiration/CashBack/CashBack2.png'],
    ],
    [
      ['Triple Tonic', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Inspiration/PerfectTiming/AlchemistCabinet.png'],
      ['Time Warp Tonic', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Inspiration/TimeWarpTonic/TimeWarpTonic.png'],
      ['Biscuit Delivery', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Inspiration/BiscuitDelivery/BiscuitDelivery.png'],
    ],
    [
      ['Cosmic Insight', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Inspiration/CosmicInsight/CosmicInsight.png'],
      ['Approach Velocity', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Resolve/ApproachVelocity/ApproachVelocity.png'],
      ['Jack Of All Trades', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Inspiration/JackOfAllTrades/JackofAllTrades2.png'],
    ],
  ],
  Sorcery: [
    [
      ['Summon Aery', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Sorcery/SummonAery/SummonAery.png'],
      ['Arcane Comet', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Sorcery/ArcaneComet/ArcaneComet.png'],
      ['Phase Rush', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Sorcery/PhaseRush/PhaseRush.png'],
    ],
    [
      ['Axiom Arcanist', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Sorcery/NullifyingOrb/Axiom_Arcanist.png'],
      ['Manaflow Band', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Sorcery/ManaflowBand/ManaflowBand.png'],
      ['Nimbus Cloak', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Sorcery/NimbusCloak/6361.png'],
    ],
    [
      ['Transcendence', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Sorcery/Transcendence/Transcendence.png'],
      ['Celerity', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Sorcery/Celerity/CelerityTemp.png'],
      ['Absolute Focus', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Sorcery/AbsoluteFocus/AbsoluteFocus.png'],
    ],
    [
      ['Scorch', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Sorcery/Scorch/Scorch.png'],
      ['Waterwalking', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Sorcery/Waterwalking/Waterwalking.png'],
      ['Gathering Storm', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Sorcery/GatheringStorm/GatheringStorm.png'],
    ],
  ],
  Domination: [
    [
      ['Electrocute', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Domination/Electrocute/Electrocute.png'],
      ['Dark Harvest', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Domination/DarkHarvest/DarkHarvest.png'],
      ['Hail of Blades', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Domination/HailOfBlades/HailOfBlades.png'],
    ],
    [
      ['Cheap Shot', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Domination/CheapShot/CheapShot.png'],
      ['Taste of Blood', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Domination/TasteOfBlood/GreenTerror_TasteOfBlood.png'],
      ['Sudden Impact', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Domination/SuddenImpact/SuddenImpact.png'],
    ],
    [
      ['Sixth Sense', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Domination/SixthSense/SixthSense.png'],
      ['Grisly Mementos', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Domination/GrislyMementos/GrislyMementos.png'],
      ['Deep Ward', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Domination/DeepWard/DeepWard.png'],
    ],
    [
      ['Treasure Hunter', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Domination/TreasureHunter/TreasureHunter.png'],
      ['Relentless Hunter', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Domination/RelentlessHunter/RelentlessHunter.png'],
      ['Ultimate Hunter', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Domination/UltimateHunter/UltimateHunter.png'],
    ],
  ],
  Resolve: [
    [
      ['Grasp of the Undying', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Resolve/GraspOfTheUndying/GraspOfTheUndying.png'],
      ['Aftershock', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Resolve/VeteranAftershock/VeteranAftershock.png'],
      ['Guardian', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Resolve/Guardian/Guardian.png'],
    ],
    [
      ['Demolish', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Resolve/Demolish/Demolish.png'],
      ['Font of Life', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Resolve/FontOfLife/FontOfLife.png'],
      ['Shield Bash', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Resolve/MirrorShell/MirrorShell.png'],
    ],
    [
      ['Conditioning', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Resolve/Conditioning/Conditioning.png'],
      ['Second Wind', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Resolve/SecondWind/SecondWind.png'],
      ['Bone Plating', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Resolve/BonePlating/BonePlating.png'],
    ],
    [
      ['Overgrowth', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Resolve/Overgrowth/Overgrowth.png'],
      ['Revitalize', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Resolve/Revitalize/Revitalize.png'],
      ['Unflinching', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/Styles/Sorcery/Unflinching/Unflinching.png'],
    ],
  ],
};

const STAT_SHARD_ROWS = [
  [
    ['Attack Speed', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/StatMods/StatModsAttackSpeedIcon.png'],
    ['Adaptive Force', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/StatMods/StatModsAdaptiveForceIcon.png'],
    ['Ability Haste', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/StatMods/StatModsCDRScalingIcon.png'],
  ],
  [
    ['Adaptive Force', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/StatMods/StatModsAdaptiveForceIcon.png'],
    ['Move Speed', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/StatMods/StatModsMovementSpeedIcon.png'],
    ['Scaling Health', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/StatMods/StatModsHealthScalingIcon.png'],
  ],
  [
    ['Scaling Health', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/StatMods/StatModsHealthScalingIcon.png'],
    ['Tenacity', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/StatMods/StatModsTenacityIcon.png'],
    ['Bonus Health', 'https://ddragon.leagueoflegends.com/cdn/img/perk-images/StatMods/StatModsHealthPlusIcon.png'],
  ],
];

const shardAliases = {
  'health scaling': 'scaling health',
  health: 'bonus health',
};

function normalizeName(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function makeRune(name, image, selectedRunes) {
  const selected = selectedRunes.find((rune) => normalizeName(rune.name) === normalizeName(name));

  return {
    name,
    image: selected?.image || image,
    active: Boolean(selected),
    number: selected?.number,
  };
}

function buildRuneRows(treeName, selectedRunes) {
  const tree = RUNE_TREES[treeName];

  if (!tree) {
    return selectedRunes.map((rune) => [{ ...rune, active: true }]);
  }

  return tree.map((row) => row.map(([name, image]) => makeRune(name, image, selectedRunes)));
}

function RuneCell({ image, name, active = false, accent = 'gold', number }) {
  return (
    <div
      className={`${styles.runeCell} ${active ? styles.activeRuneCell : styles.inactiveRuneCell} ${styles[accent]}`}
      title={name}
    >
      {image ? <img src={image} alt={name} /> : <span aria-hidden="true" />}
      {number && <b>{number}</b>}
    </div>
  );
}

function RuneMatrix({ rows, accent, isSecondary = false }) {
  const visibleRows = isSecondary ? rows.slice(1) : rows;

  return (
    <div className={styles.runeMatrix}>
      {visibleRows.map((row, rowIndex) => (
        <div className={styles.runeMatrixRow} key={rowIndex}>
          {row.map((rune) => (
            <RuneCell
              key={rune.name}
              accent={accent}
              active={rune.active}
              image={rune.image}
              name={rune.name}
              number={rune.number}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function ShardCell({ label, image, selected }) {
  return (
    <div
      className={`${styles.shardCell} ${selected ? styles.activeShardCell : ''}`}
      title={label}
      aria-label={label}
    >
      <img src={image} alt={label} />
    </div>
  );
}

function StatShards({ runes }) {
  const selectedShards = [runes.shard_1, runes.shard_2, runes.shard_3].map((value) => {
    const normalized = normalizeName(value);
    return shardAliases[normalized] || normalized;
  });

  return (
    <div className={styles.shardMatrix} aria-label="Stat shards">
      {STAT_SHARD_ROWS.map((row, rowIndex) => (
        <div className={styles.shardRow} key={rowIndex}>
          {row.map(([label, image]) => (
            <ShardCell
              key={label}
              label={label}
              image={image}
              selected={selectedShards[rowIndex] === normalizeName(label)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function RunesSection({ runes }) {
  if (!runes) {
    return (
      <section id="runes" className={styles.sectionCard}>
        <div className={styles.emptyDetailState}>
          <span>💎</span>
          <strong>Chưa có dữ liệu rune cho lane này</strong>
          <small>Admin đang cập nhật...</small>
        </div>
      </section>
    );
  }

  const primarySelected = [
    { name: runes.keystone, image: runes.keystone_img, number: 1 },
    { name: runes.primary_rune_1 || runes.rune_1, image: runes.primary_rune_1_img || runes.rune_1_img },
    { name: runes.primary_rune_2 || runes.rune_2, image: runes.primary_rune_2_img || runes.rune_2_img, number: 2 },
    { name: runes.primary_rune_3 || runes.rune_3, image: runes.primary_rune_3_img || runes.rune_3_img },
  ];

  const secondarySelected = [
    { name: runes.secondary_rune_1, image: runes.secondary_rune_1_img },
    { name: runes.secondary_rune_2, image: runes.secondary_rune_2_img, number: 3 },
  ];

  const primaryRows = buildRuneRows(runes.primary_tree, primarySelected);
  const secondaryRows = buildRuneRows(runes.secondary_tree, secondarySelected);

  return (
    <section id="runes" className={`${styles.sectionCard} ${styles.runesSection}`}>
      <div className={styles.sectionHeading}>
        <h2>Runes</h2>
        <span>Win Rate {Number(runes.win_rate || 0).toFixed(1)}% • Patch {runes.patch || '-'}</span>
      </div>
      <div className={styles.runePanel}>
        <article className={styles.runeTree}>
          <div className={styles.runeTreeHeading}>
            <h3>{runes.primary_tree}</h3>
            <span className={styles.primaryBadge}>Primary</span>
          </div>
          <RuneMatrix rows={primaryRows} accent="gold" />
        </article>
        <article className={styles.runeTree}>
          <div className={styles.runeTreeHeading}>
            <h3>{runes.secondary_tree}</h3>
            <span className={styles.secondaryBadge}>Secondary</span>
          </div>
          <RuneMatrix rows={secondaryRows} accent="cyan" isSecondary />
          <StatShards runes={runes} />
        </article>
      </div>
      {runes.note && <p className={styles.noteText}>{runes.note}</p>}
    </section>
  );
}

export default RunesSection;
