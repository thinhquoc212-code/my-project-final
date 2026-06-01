import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Col,
  Divider,
  Form,
  Image,
  Input,
  InputNumber,
  List,
  message,
  Popconfirm,
  Radio,
  Row,
  Select,
  Space,
  Spin,
  Tabs,
  Typography,
} from 'antd';
import { DeleteOutlined, SaveOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import buildGuideAdminApi from '../../api/buildGuideAdminApi';
import championAdminApi from '../../api/championAdminApi';
import styles from './BuildGuidePage.module.css';

const { Title, Text } = Typography;
const lanes = ['TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT'];
const runeTrees = ['Precision', 'Domination', 'Sorcery', 'Resolve', 'Inspiration'];
const spells = ['Flash', 'Ignite', 'Exhaust', 'Ghost', 'Barrier', 'Cleanse', 'Teleport', 'Smite', 'Heal', 'Clarity', 'Mark'];
const shardsOneTwo = ['Adaptive Force', 'Attack Speed', 'Ability Haste'];
const shardsThree = ['Armor', 'Magic Resist', 'Health'];
const abilityKeys = ['P', 'Q', 'W', 'E', 'R'];

const emptyItems = Array.from({ length: 6 }, () => ({ name: '', img: '' }));
const emptySituational = Array.from({ length: 2 }, () => ({ name: '', img: '' }));
const defaultLevels = {
  1: 'Q', 2: 'W', 3: 'E', 4: 'Q', 5: 'Q', 6: 'R',
  7: 'Q', 8: 'W', 9: 'Q', 10: 'W', 11: 'R', 12: 'W',
  13: 'W', 14: 'E', 15: 'E', 16: 'R', 17: 'E', 18: 'E',
};

function itemFrom(build, index) {
  return {
    name: build?.[`item_${index}`] || '',
    img: build?.[`item_${index}_img`] || '',
  };
}

function normalizeAbility(ability = {}, key) {
  return {
    key,
    ability_key: key,
    name: ability.name || '',
    description: ability.description || '',
    image_url: ability.image_url || '',
    cooldown: ability.cooldown || '',
    cost: ability.cost || '',
    range: ability.range || '',
  };
}

function SlotEditor({ value, onChange, label, imageSize = 48 }) {
  return (
    <Card size="small" hoverable className={styles.slotEditor}>
      <Text strong className={styles.slotLabel}>{label}</Text>
      <div className={styles.slotBody}>
        <div className={styles.slotPreview} style={{ width: imageSize, height: imageSize }}>
          {value?.img ? (
            <Image src={value.img} width={imageSize} height={imageSize} style={{ objectFit: 'cover', borderRadius: 8 }} />
          ) : (
            <span>+</span>
          )}
        </div>
        <div className={styles.slotInputs}>
          <Input
            size="small"
            placeholder="Name"
            value={value?.name}
            onChange={(event) => onChange({ ...value, name: event.target.value })}
          />
          <Input
            size="small"
            placeholder="Image URL"
            value={value?.img}
            onChange={(event) => onChange({ ...value, img: event.target.value })}
          />
        </div>
      </div>
    </Card>
  );
}

function BuildGuidePage() {
  const { championId } = useParams();
  const navigate = useNavigate();
  const [champion, setChampion] = useState(null);
  const [champions, setChampions] = useState([]);
  const [selectedLane, setSelectedLane] = useState('ADC');
  const [availableLanes, setAvailableLanes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activeAbilityKey, setActiveAbilityKey] = useState('P');

  const [buildData, setBuildData] = useState({
    build_name: 'Recommended Build',
    items: emptyItems,
    boots: { name: '', img: '' },
    situational: emptySituational,
    win_rate: 0,
    pick_rate: 0,
    patch: '',
    note: '',
  });
  const [runesData, setRunesData] = useState({
    primary_tree: 'Precision',
    keystone: { name: '', img: '' },
    primary_runes: Array.from({ length: 3 }, () => ({ name: '', img: '' })),
    secondary_tree: 'Inspiration',
    secondary_runes: Array.from({ length: 2 }, () => ({ name: '', img: '' })),
    shards: ['Adaptive Force', 'Adaptive Force', 'Armor'],
    win_rate: 0,
    patch: '',
    note: '',
  });
  const [spellsData, setSpellsData] = useState({
    spell_1: { name: 'Flash', img: '' },
    spell_2: { name: '', img: '' },
    win_rate: 0,
    patch: '',
    note: '',
  });
  const [skillOrderData, setSkillOrderData] = useState({
    skill_priority: 'R>Q>W>E',
    max_first: 'Q',
    levels: defaultLevels,
    patch: '',
    note: '',
  });
  const [abilitiesData, setAbilitiesData] = useState(abilityKeys.map((key) => normalizeAbility({}, key)));
  const [countersData, setCountersData] = useState({ strongAgainst: [], weakAgainst: [] });
  const [newCounters, setNewCounters] = useState({
    strong_against: { counter_champion_id: null, win_rate_vs: 50, note: '' },
    weak_against: { counter_champion_id: null, win_rate_vs: 50, note: '' },
  });

  useEffect(() => {
    async function loadChampion() {
      try {
        const [championResponse, championsResponse] = await Promise.all([
          championAdminApi.getById(championId),
          championAdminApi.getAll({ page: 1, limit: 100 }),
        ]);
        setChampion(championResponse.data.data);
        setChampions(championsResponse.data.data || []);
      } catch (error) {
        message.error('Không thể tải thông tin tướng');
      }
    }

    loadChampion();
  }, [championId]);

  const hydrateGuide = useCallback((guide = {}) => {
    const build = guide.build || {};
    setAvailableLanes(guide.availableLanes || []);
    setBuildData({
      build_name: build.build_name || 'Recommended Build',
      items: [1, 2, 3, 4, 5, 6].map((index) => itemFrom(build, index)),
      boots: { name: build.boots || '', img: build.boots_img || '' },
      situational: [
        { name: build.situational_1 || '', img: build.situational_1_img || '' },
        { name: build.situational_2 || '', img: build.situational_2_img || '' },
      ],
      win_rate: Number(build.win_rate || 0),
      pick_rate: Number(build.pick_rate || 0),
      patch: build.patch || '',
      note: build.note || '',
    });

    const runes = guide.runes || {};
    setRunesData({
      primary_tree: runes.primary_tree || 'Precision',
      keystone: { name: runes.keystone || '', img: runes.keystone_img || '' },
      primary_runes: [
        { name: runes.primary_rune_1 || runes.rune_1 || '', img: runes.primary_rune_1_img || runes.rune_1_img || '' },
        { name: runes.primary_rune_2 || runes.rune_2 || '', img: runes.primary_rune_2_img || runes.rune_2_img || '' },
        { name: runes.primary_rune_3 || runes.rune_3 || '', img: runes.primary_rune_3_img || runes.rune_3_img || '' },
      ],
      secondary_tree: runes.secondary_tree || 'Inspiration',
      secondary_runes: [
        { name: runes.secondary_rune_1 || '', img: runes.secondary_rune_1_img || '' },
        { name: runes.secondary_rune_2 || '', img: runes.secondary_rune_2_img || '' },
      ],
      shards: [runes.shard_1 || 'Adaptive Force', runes.shard_2 || 'Adaptive Force', runes.shard_3 || 'Armor'],
      win_rate: Number(runes.win_rate || 0),
      patch: runes.patch || '',
      note: runes.note || '',
    });

    const guideSpells = guide.spells || {};
    setSpellsData({
      spell_1: { name: guideSpells.spell_1 || 'Flash', img: guideSpells.spell_1_img || '' },
      spell_2: { name: guideSpells.spell_2 || '', img: guideSpells.spell_2_img || '' },
      win_rate: Number(guideSpells.win_rate || 0),
      patch: guideSpells.patch || '',
      note: guideSpells.note || '',
    });

    const skillOrder = guide.skillOrder || {};
    setSkillOrderData({
      skill_priority: skillOrder.skill_priority || 'R>Q>W>E',
      max_first: skillOrder.max_first || 'Q',
      levels: typeof skillOrder.levels === 'string' ? JSON.parse(skillOrder.levels) : skillOrder.levels || defaultLevels,
      patch: skillOrder.patch || '',
      note: skillOrder.note || '',
    });

    setAbilitiesData(abilityKeys.map((key) => {
      const ability = (guide.abilities || []).find((item) => item.ability_key === key);
      return normalizeAbility(ability, key);
    }));
    setCountersData(guide.counters || { strongAgainst: [], weakAgainst: [] });
  }, []);

  const loadGuide = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await buildGuideAdminApi.getBuildGuide(championId, selectedLane);
      hydrateGuide(response.data.data || {});
    } catch (error) {
      message.error('Không thể tải build guide');
    } finally {
      setIsLoading(false);
    }
  }, [championId, hydrateGuide, selectedLane]);

  useEffect(() => {
    loadGuide();
  }, [loadGuide]);

  function updateArray(setter, key, index, nextValue) {
    setter((current) => {
      const nextArray = [...current[key]];
      nextArray[index] = nextValue;
      return { ...current, [key]: nextArray };
    });
  }

  async function save(request) {
    setIsSaving(true);
    try {
      await request();
      message.success('Lưu thành công');
      await loadGuide();
    } catch (error) {
      message.error(error.response?.data?.error || 'Không thể lưu dữ liệu');
    } finally {
      setIsSaving(false);
    }
  }

  const championOptions = useMemo(
    () => champions
      .filter((item) => String(item.id) !== String(championId))
      .map((item) => ({ value: item.id, label: item.name })),
    [championId, champions],
  );

  async function addCounter(type) {
    const payload = newCounters[type];
    if (!payload.counter_champion_id) {
      message.warning('Chọn tướng counter trước');
      return;
    }
    await save(() => buildGuideAdminApi.addCounter(championId, { ...payload, type }));
    setNewCounters((current) => ({
      ...current,
      [type]: { counter_champion_id: null, win_rate_vs: 50, note: '' },
    }));
  }

  function renderBuildTab() {
    return (
      <Form layout="vertical">
        <Form.Item label="Tên Build">
          <Input value={buildData.build_name} onChange={(event) => setBuildData({ ...buildData, build_name: event.target.value })} />
        </Form.Item>
        <Divider orientation="left">CORE ITEMS</Divider>
        <Row gutter={[12, 12]}>
          {buildData.items.map((item, index) => (
            <Col span={4} key={index}>
              <SlotEditor value={item} label={`Item ${index + 1}`} onChange={(value) => updateArray(setBuildData, 'items', index, value)} />
            </Col>
          ))}
        </Row>
        <Divider orientation="left">BOOTS</Divider>
        <Row gutter={[12, 12]}>
          <Col span={4}><SlotEditor value={buildData.boots} label="Boots" onChange={(value) => setBuildData({ ...buildData, boots: value })} /></Col>
        </Row>
        <Divider orientation="left">SITUATIONAL</Divider>
        <Row gutter={[12, 12]}>
          {buildData.situational.map((item, index) => (
            <Col span={4} key={index}>
              <SlotEditor value={item} label={`Situational ${index + 1}`} onChange={(value) => updateArray(setBuildData, 'situational', index, value)} />
            </Col>
          ))}
        </Row>
        <Divider orientation="left">STATS</Divider>
        <Row gutter={16}>
          <Col span={8}><Form.Item label="Win Rate (%)"><InputNumber min={0} max={100} step={0.1} style={{ width: '100%' }} value={buildData.win_rate} onChange={(value) => setBuildData({ ...buildData, win_rate: value })} /></Form.Item></Col>
          <Col span={8}><Form.Item label="Pick Rate (%)"><InputNumber min={0} max={100} step={0.1} style={{ width: '100%' }} value={buildData.pick_rate} onChange={(value) => setBuildData({ ...buildData, pick_rate: value })} /></Form.Item></Col>
          <Col span={8}><Form.Item label="Patch"><Input value={buildData.patch} onChange={(event) => setBuildData({ ...buildData, patch: event.target.value })} /></Form.Item></Col>
        </Row>
        <Form.Item label="Ghi chú"><Input.TextArea rows={3} value={buildData.note} onChange={(event) => setBuildData({ ...buildData, note: event.target.value })} /></Form.Item>
        <Button type="primary" block loading={isSaving} icon={<SaveOutlined />} onClick={() => save(() => buildGuideAdminApi.saveBuild(championId, { lane: selectedLane, ...buildData }))}>Lưu Build</Button>
      </Form>
    );
  }

  function renderRunesTab() {
    return (
      <Form layout="vertical" className={styles.runesForm}>
        <div className={styles.runesGrid}>
          <section className={styles.runePanel}>
            <Divider orientation="left">PRIMARY TREE</Divider>
            <Form.Item label="Tree">
              <Select
                value={runesData.primary_tree}
                options={runeTrees.map((tree) => ({ value: tree }))}
                onChange={(value) => setRunesData({ ...runesData, primary_tree: value })}
              />
            </Form.Item>
            <SlotEditor imageSize={56} value={runesData.keystone} label="Keystone" onChange={(value) => setRunesData({ ...runesData, keystone: value })} />
            <Divider orientation="left">Primary Runes</Divider>
            <div className={styles.slotStack}>
              {runesData.primary_runes.map((rune, index) => (
                <SlotEditor key={index} value={rune} label={`Rune ${index + 1}`} onChange={(value) => updateArray(setRunesData, 'primary_runes', index, value)} />
              ))}
            </div>
          </section>

          <section className={styles.runePanel}>
            <Divider orientation="left">SECONDARY TREE</Divider>
            <Form.Item label="Tree">
              <Select
                value={runesData.secondary_tree}
                options={runeTrees.filter((tree) => tree !== runesData.primary_tree).map((tree) => ({ value: tree }))}
                onChange={(value) => setRunesData({ ...runesData, secondary_tree: value })}
              />
            </Form.Item>
            <Divider orientation="left">Secondary Runes</Divider>
            <div className={styles.slotStack}>
              {runesData.secondary_runes.map((rune, index) => (
                <SlotEditor key={index} value={rune} label={`Secondary ${index + 1}`} onChange={(value) => updateArray(setRunesData, 'secondary_runes', index, value)} />
              ))}
            </div>
            <Divider orientation="left">Stat Shards</Divider>
            <div className={styles.shardGrid}>
              {[0, 1, 2].map((index) => (
                <Select
                  key={index}
                  value={runesData.shards[index]}
                  options={(index === 2 ? shardsThree : shardsOneTwo).map((value) => ({ value }))}
                  onChange={(value) => updateArray(setRunesData, 'shards', index, value)}
                />
              ))}
            </div>
          </section>
        </div>

        <div className={styles.runeMetaGrid}>
          <Form.Item label="Win Rate (%)">
            <InputNumber min={0} max={100} step={0.1} style={{ width: '100%' }} value={runesData.win_rate} onChange={(value) => setRunesData({ ...runesData, win_rate: value })} />
          </Form.Item>
          <Form.Item label="Patch">
            <Input value={runesData.patch} onChange={(event) => setRunesData({ ...runesData, patch: event.target.value })} />
          </Form.Item>
        </div>
        <Form.Item label="Ghi chú">
          <Input.TextArea rows={3} value={runesData.note} onChange={(event) => setRunesData({ ...runesData, note: event.target.value })} />
        </Form.Item>
        <Button type="primary" block loading={isSaving} icon={<SaveOutlined />} onClick={() => save(() => buildGuideAdminApi.saveRunes(championId, { lane: selectedLane, ...runesData }))}>Lưu Runes</Button>
      </Form>
    );
  }

  function renderSpellsTab() {
    return (
      <Form layout="vertical">
        <Row gutter={24} justify="center">
          {[['spell_1', 'Spell 1'], ['spell_2', 'Spell 2']].map(([key, label]) => (
            <Col span={8} key={key}>
              <Card>
                <Space direction="vertical" style={{ width: '100%' }}>
                  {spellsData[key].img && <Image src={spellsData[key].img} width={64} height={64} />}
                  <Text strong>{label}</Text>
                  <Select value={spellsData[key].name} options={spells.map((spell) => ({ value: spell }))} onChange={(value) => setSpellsData({ ...spellsData, [key]: { ...spellsData[key], name: value } })} />
                  <Input placeholder="Image URL" value={spellsData[key].img} onChange={(event) => setSpellsData({ ...spellsData, [key]: { ...spellsData[key], img: event.target.value } })} />
                </Space>
              </Card>
            </Col>
          ))}
        </Row>
        <Row gutter={16} style={{ marginTop: 16 }}>
          <Col span={8}><Form.Item label="Win Rate (%)"><InputNumber min={0} max={100} step={0.1} style={{ width: '100%' }} value={spellsData.win_rate} onChange={(value) => setSpellsData({ ...spellsData, win_rate: value })} /></Form.Item></Col>
          <Col span={8}><Form.Item label="Patch"><Input value={spellsData.patch} onChange={(event) => setSpellsData({ ...spellsData, patch: event.target.value })} /></Form.Item></Col>
          <Col span={24}><Form.Item label="Ghi chú"><Input.TextArea rows={3} value={spellsData.note} onChange={(event) => setSpellsData({ ...spellsData, note: event.target.value })} /></Form.Item></Col>
        </Row>
        <Button type="primary" block loading={isSaving} icon={<SaveOutlined />} onClick={() => save(() => buildGuideAdminApi.saveSpells(championId, { lane: selectedLane, ...spellsData }))}>Lưu Spells</Button>
      </Form>
    );
  }

  function renderSkillOrderTab() {
    return (
      <Form layout="vertical">
        <Row gutter={16}>
          <Col span={12}><Form.Item label="Skill Priority"><Input addonBefore="Priority" value={skillOrderData.skill_priority} onChange={(event) => setSkillOrderData({ ...skillOrderData, skill_priority: event.target.value })} /></Form.Item></Col>
          <Col span={6}><Form.Item label="Max First"><Select value={skillOrderData.max_first} options={['Q', 'W', 'E'].map((value) => ({ value }))} onChange={(value) => setSkillOrderData({ ...skillOrderData, max_first: value })} /></Form.Item></Col>
          <Col span={6}><Form.Item label="Patch"><Input value={skillOrderData.patch} onChange={(event) => setSkillOrderData({ ...skillOrderData, patch: event.target.value })} /></Form.Item></Col>
        </Row>
        <Divider orientation="left">BẢNG THỨ TỰ NÂNG KỸ NĂNG (Level 1-18)</Divider>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', minWidth: 920 }}>
            <thead>
              <tr><th />{Array.from({ length: 18 }).map((_, index) => <th key={index}>{index + 1}</th>)}</tr>
            </thead>
            <tbody>
              {['Q', 'W', 'E', 'R'].map((skill) => (
                <tr key={skill}>
                  <th>{skill}</th>
                  {Array.from({ length: 18 }).map((_, index) => {
                    const level = String(index + 1);
                    return (
                      <td key={level} style={{ padding: 3 }}>
                        <Select
                          size="small"
                          style={{ width: 48 }}
                          disabled={skill === 'R' && !['6', '11', '16'].includes(level)}
                          value={skillOrderData.levels[level] === skill ? skill : ''}
                          options={['', 'Q', 'W', 'E', 'R'].map((value) => ({ value, label: value || '-' }))}
                          onChange={(value) => setSkillOrderData((current) => ({
                            ...current,
                            levels: { ...current.levels, [level]: value || current.levels[level] },
                          }))}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Text type="secondary">{Object.entries(skillOrderData.levels).map(([level, skill]) => `${level}:${skill}`).join(' → ')}</Text>
        <Form.Item label="Ghi chú" style={{ marginTop: 16 }}><Input.TextArea rows={3} value={skillOrderData.note} onChange={(event) => setSkillOrderData({ ...skillOrderData, note: event.target.value })} /></Form.Item>
        <Button type="primary" block loading={isSaving} icon={<SaveOutlined />} onClick={() => save(() => buildGuideAdminApi.saveSkillOrder(championId, { lane: selectedLane, ...skillOrderData }))}>Lưu Skill Order</Button>
      </Form>
    );
  }

  function renderAbilitiesTab() {
    const selectedAbility = abilitiesData.find((ability) => ability.key === activeAbilityKey) || abilitiesData[0];
    const updateAbility = (patch) => setAbilitiesData((current) => current.map((ability) => (ability.key === activeAbilityKey ? { ...ability, ...patch } : ability)));

    return (
      <Form layout="vertical">
        <Radio.Group value={activeAbilityKey} onChange={(event) => setActiveAbilityKey(event.target.value)} buttonStyle="solid">
          {abilityKeys.map((key) => <Radio.Button key={key} value={key}>{key}</Radio.Button>)}
        </Radio.Group>
        <Divider />
        <Row gutter={16}>
          <Col span={4}>
            {selectedAbility.image_url && <Image src={selectedAbility.image_url} width={80} height={80} />}
            <Form.Item label="URL ảnh"><Input value={selectedAbility.image_url} onChange={(event) => updateAbility({ image_url: event.target.value })} /></Form.Item>
          </Col>
          <Col span={20}>
            <Form.Item label="Tên kỹ năng"><Input value={selectedAbility.name} onChange={(event) => updateAbility({ name: event.target.value })} /></Form.Item>
            <Row gutter={8}>
              <Col span={8}><Form.Item label="Cooldown"><Input value={selectedAbility.cooldown} onChange={(event) => updateAbility({ cooldown: event.target.value })} /></Form.Item></Col>
              <Col span={8}><Form.Item label="Cost"><Input value={selectedAbility.cost} onChange={(event) => updateAbility({ cost: event.target.value })} /></Form.Item></Col>
              <Col span={8}><Form.Item label="Range"><Input value={selectedAbility.range} onChange={(event) => updateAbility({ range: event.target.value })} /></Form.Item></Col>
            </Row>
            <Form.Item label="Mô tả kỹ năng"><Input.TextArea rows={4} value={selectedAbility.description} onChange={(event) => updateAbility({ description: event.target.value })} /></Form.Item>
          </Col>
        </Row>
        <Button type="primary" loading={isSaving} icon={<SaveOutlined />} onClick={() => save(() => buildGuideAdminApi.saveAbilities(championId, { abilities: abilitiesData }))}>Lưu Tất Cả Abilities</Button>
      </Form>
    );
  }

  function renderCounterColumn(type, title, data) {
    return (
      <Col span={12}>
        <Card title={title} headStyle={{ background: type === 'strong_against' ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)' }}>
          <List
            dataSource={data}
            renderItem={(item) => (
              <List.Item
                actions={[
                  <Popconfirm key="delete" title="Xoá counter?" onConfirm={() => save(() => buildGuideAdminApi.deleteCounter(championId, item.counter_id || item.id))}>
                    <Button danger icon={<DeleteOutlined />} />
                  </Popconfirm>,
                ]}
              >
                <List.Item.Meta avatar={<Avatar src={item.image_url} />} title={item.name} description={item.note || '-'} />
                <Space>
                  <InputNumber defaultValue={Number(item.win_rate_vs || 0)} min={0} max={100} formatter={(value) => `${value}%`} parser={(value) => value.replace('%', '')} onBlur={(event) => save(() => buildGuideAdminApi.updateCounter(championId, item.counter_id || item.id, { win_rate_vs: event.target.value, note: item.note }))} />
                </Space>
              </List.Item>
            )}
          />
          <Divider>Thêm counter</Divider>
          <Space.Compact style={{ width: '100%' }}>
            <Select
              showSearch
              style={{ minWidth: 180 }}
              placeholder="Chọn tướng"
              value={newCounters[type].counter_champion_id}
              options={championOptions}
              filterOption={(input, option) => String(option?.label || '').toLowerCase().includes(input.toLowerCase())}
              onChange={(value) => setNewCounters((current) => ({ ...current, [type]: { ...current[type], counter_champion_id: value } }))}
            />
            <InputNumber min={0} max={100} value={newCounters[type].win_rate_vs} onChange={(value) => setNewCounters((current) => ({ ...current, [type]: { ...current[type], win_rate_vs: value } }))} />
            <Button type="primary" onClick={() => addCounter(type)}>+ Thêm</Button>
          </Space.Compact>
          <Input style={{ marginTop: 8 }} placeholder="Ghi chú" value={newCounters[type].note} onChange={(event) => setNewCounters((current) => ({ ...current, [type]: { ...current[type], note: event.target.value } }))} />
        </Card>
      </Col>
    );
  }

  function renderCountersTab() {
    return (
      <Row gutter={24}>
        {renderCounterColumn('strong_against', '✅ Mạnh Hơn (Strong Against)', countersData.strongAgainst || [])}
        {renderCounterColumn('weak_against', '❌ Yếu Hơn (Weak Against)', countersData.weakAgainst || [])}
      </Row>
    );
  }

  const tabItems = [
    { key: 'build', label: '🗡 Build Items', children: renderBuildTab() },
    { key: 'runes', label: '💎 Runes', children: renderRunesTab() },
    { key: 'spells', label: '✨ Summoner Spells', children: renderSpellsTab() },
    { key: 'skill-order', label: '📊 Skill Order', children: renderSkillOrderTab() },
    { key: 'abilities', label: '⚡ Abilities', children: renderAbilitiesTab() },
    { key: 'counters', label: '⚔ Counters', children: renderCountersTab() },
  ];

  return (
    <Spin spinning={isLoading || isSaving}>
      <Card className={styles.pageCard}>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Text type="secondary">Quản lý Tướng → {champion?.name || championId} → Build Guide</Text>
          <Row justify="space-between" align="middle" gutter={16}>
            <Col>
              <Space>
                <Avatar src={champion?.image_url} size={48} />
                <div>
                  <Title level={3} style={{ margin: 0 }}>{champion?.name || 'Champion'} — Build Guide</Title>
                  <Badge color="blue" text={selectedLane} />
                  {availableLanes.length > 0 && <Text type="secondary"> • Available: {availableLanes.join(', ')}</Text>}
                </div>
              </Space>
            </Col>
            <Col>
              <Space>
                <Select style={{ width: 160 }} value={selectedLane} options={lanes.map((lane) => ({ value: lane }))} onChange={setSelectedLane} />
                <Button onClick={() => navigate(-1)}>← Quay Lại</Button>
              </Space>
            </Col>
          </Row>
          <Tabs className={styles.guideTabs} tabPosition="left" items={tabItems} />
        </Space>
      </Card>
    </Spin>
  );
}

export default BuildGuidePage;
