(function () {
  // Crisp editorial SVG diagrams faithfully modeling Case 1: 物业报修管理系统
  // Palette harmonized with Claude warm paper (#faf9f5 / #efe9de / #141413 / #cc785c / #5db8a6 / #2f7d44)

  function renderActor(x, y, label) {
    return `
      <g transform="translate(${x}, ${y})">
        <circle cx="0" cy="-22" r="9" fill="#2f7d44" fill-opacity="0.16" stroke="#2f7d44" stroke-width="2"/>
        <line x1="0" y1="-13" x2="0" y2="10" stroke="#2f7d44" stroke-width="2" stroke-linecap="round"/>
        <line x1="-13" y1="-4" x2="13" y2="-4" stroke="#2f7d44" stroke-width="2" stroke-linecap="round"/>
        <line x1="0" y1="10" x2="-10" y2="25" stroke="#2f7d44" stroke-width="2" stroke-linecap="round"/>
        <line x1="0" y1="10" x2="10" y2="25" stroke="#2f7d44" stroke-width="2" stroke-linecap="round"/>
        <text x="0" y="42" text-anchor="middle" font-size="12" font-weight="500" fill="#141413">${label}</text>
      </g>
    `;
  }

  function renderOval(cx, cy, rx, ry, label, tone) {
    const styles = {
      user: { fill: '#cc785c', stroke: '#a9583e', text: '#ffffff' },
      func: { fill: '#efe9de', stroke: '#5db8a6', text: '#141413' },
      overview: { fill: '#252320', stroke: '#141413', text: '#faf9f5' }
    };
    const s = styles[tone] || styles.func;
    return `
      <g>
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${s.fill}" stroke="${s.stroke}" stroke-width="1.5"/>
        <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="12" font-weight="500" fill="${s.text}">${label}</text>
      </g>
    `;
  }

  function renderDashedLink(x1, y1, x2, y2, tag) {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    return `
      <g>
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8e8b82" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#arrow-muted)"/>
        ${tag ? `<rect x="${mx - 22}" y="${my - 8}" width="44" height="15" rx="4" fill="#faf9f5" fill-opacity="0.9"/><text x="${mx}" y="${my + 3}" text-anchor="middle" font-size="9.5" fill="#6c6a64">${tag}</text>` : ''}
      </g>
    `;
  }

  function defsMarkup() {
    return `
      <defs>
        <marker id="arrow-ink" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#3d3d3a"/>
        </marker>
        <marker id="arrow-muted" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#8e8b82"/>
        </marker>
        <marker id="arrow-coral" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#cc785c"/>
        </marker>
      </defs>
    `;
  }

  function renderUseCase() {
    return `
      <div class="diagram-stack">
        <div class="diagram-subcard">
          <div class="diagram-subhead">
            <span class="diagram-badge">（1）概述级用例图</span>
            <span class="diagram-caption">总体描述系统划分的四大业务端</span>
          </div>
          <svg viewBox="0 0 640 230" class="diagram-svg" role="img" aria-label="物业报修管理系统概述级用例图">
            ${defsMarkup()}
            ${renderActor(150, 115, '物业报修系统')}
            ${renderDashedLink(172, 102, 345, 42, '«包含»')}
            ${renderDashedLink(172, 108, 345, 90, '«包含»')}
            ${renderDashedLink(172, 118, 345, 138, '«包含»')}
            ${renderDashedLink(172, 124, 345, 186, '«包含»')}
            ${renderOval(425, 40, 74, 19, '管理端', 'overview')}
            ${renderOval(425, 88, 74, 19, '业主端', 'overview')}
            ${renderOval(425, 136, 74, 19, '客服端', 'overview')}
            ${renderOval(425, 184, 74, 19, '维修端', 'overview')}
          </svg>
        </div>

        <div class="diagram-subcard">
          <div class="diagram-subhead">
            <span class="diagram-badge">（2）用户级和功能级用例图</span>
            <span class="diagram-caption">陶土红椭圆为用户级（对某一实体的操作是一个功能），浅青描边椭圆为功能级</span>
          </div>
          <svg viewBox="0 0 920 390" class="diagram-svg" role="img" aria-label="物业报修管理系统用户级和功能级用例图">
            ${defsMarkup()}
            <!-- Left column: 业主 & 客服 -->
            ${renderActor(58, 120, '业主')}
            ${renderDashedLink(78, 105, 136, 72, '«包含»')}
            ${renderDashedLink(78, 128, 136, 178, '«包含»')}
            ${renderOval(198, 70, 58, 19, '业主报修', 'user')}
            ${renderOval(198, 180, 58, 19, '评价打分', 'user')}

            ${renderDashedLink(256, 62, 314, 36, '«包含»')}
            ${renderDashedLink(256, 70, 314, 78, '«包含»')}
            ${renderDashedLink(256, 78, 314, 120, '«包含»')}
            ${renderOval(382, 34, 64, 17, '录入报修内容', 'func')}
            ${renderOval(382, 78, 64, 17, '上传报修图片', 'func')}
            ${renderOval(382, 122, 64, 17, '提交报修单', 'func')}

            ${renderDashedLink(256, 176, 314, 168, '«包含»')}
            ${renderDashedLink(256, 185, 314, 210, '«包含»')}
            ${renderOval(382, 168, 64, 17, '查询维修情况', 'func')}
            ${renderOval(382, 212, 64, 17, '录入评价和打分', 'func')}

            ${renderActor(58, 305, '客服')}
            ${renderDashedLink(78, 305, 136, 305, '«包含»')}
            ${renderOval(198, 305, 58, 19, '报修接单', 'user')}
            ${renderDashedLink(256, 297, 314, 266, '«包含»')}
            ${renderDashedLink(256, 305, 314, 308, '«包含»')}
            ${renderDashedLink(256, 313, 314, 350, '«包含»')}
            ${renderOval(382, 264, 64, 17, '查询报修单', 'func')}
            ${renderOval(382, 308, 64, 17, '指定维修人员', 'func')}
            ${renderOval(382, 352, 64, 17, '生成维修单', 'func')}

            <!-- Right column: 维修 & 管理员 -->
            ${renderActor(515, 108, '维修')}
            ${renderDashedLink(535, 98, 594, 74, '«包含»')}
            ${renderDashedLink(535, 114, 594, 134, '«包含»')}
            ${renderOval(656, 72, 60, 19, '提交维修结果', 'user')}
            ${renderOval(656, 134, 60, 19, '查看评价打分', 'user')}

            ${renderDashedLink(716, 65, 774, 42, '«包含»')}
            ${renderDashedLink(716, 72, 774, 84, '«包含»')}
            ${renderDashedLink(716, 79, 774, 126, '«包含»')}
            ${renderOval(840, 40, 62, 17, '查询维修单', 'func')}
            ${renderOval(840, 84, 62, 17, '上传维修照片', 'func')}
            ${renderOval(840, 128, 62, 17, '提交维修结果', 'func')}

            ${renderActor(515, 286, '管理员')}
            ${renderDashedLink(536, 272, 594, 232, '«包含»')}
            ${renderDashedLink(536, 286, 594, 286, '«包含»')}
            ${renderDashedLink(536, 300, 594, 340, '«包含»')}
            ${renderOval(662, 230, 64, 19, '业主信息维护', 'user')}
            ${renderOval(662, 286, 64, 19, '客服人员维护', 'user')}
            ${renderOval(662, 342, 64, 19, '维修人员维护', 'user')}
          </svg>
        </div>
      </div>
    `;
  }

  function renderVerticalText(cx, cy, text, fontSize, fill, lineGap) {
    const chars = Array.from(text);
    const step = lineGap || (fontSize + 2);
    const startY = cy - ((chars.length - 1) * step) / 2;
    return chars
      .map(
        (ch, i) =>
          `<text x="${cx}" y="${(startY + i * step).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="${fontSize}" fill="${fill}">${ch}</text>`
      )
      .join('');
  }

  function renderSwimlane() {
    const box = (x, y, w, h, line1, line2) => `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#faf9f5" stroke="#3d3d3a" stroke-width="1.3"/>
        ${line2
          ? `<text x="${x + w / 2}" y="${y + h / 2 - 4}" text-anchor="middle" font-size="11.5" fill="#141413">${line1}</text>
             <text x="${x + w / 2}" y="${y + h / 2 + 12}" text-anchor="middle" font-size="11.5" fill="#141413">${line2}</text>`
          : `<text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="11.5" fill="#141413">${line1}</text>`
        }
      </g>
    `;
    return `
      <div class="diagram-subcard">
        <div class="diagram-subhead">
          <span class="diagram-badge">跨职能系统流程图（功能级）</span>
          <span class="diagram-caption">横向按业务阶段划分，纵向按四大角色端划分，对应功能级用例</span>
        </div>
        <svg viewBox="0 0 860 660" class="diagram-svg" role="img" aria-label="物业报修管理系统跨职能系统流程图">
          ${defsMarkup()}
          <!-- Outer frame -->
          <rect x="20" y="14" width="820" height="632" rx="10" fill="#f5f0e8" stroke="#c8bfb4" stroke-width="1.3"/>
          <!-- Top header bar -->
          <rect x="20" y="14" width="820" height="32" rx="10" fill="#181715"/>
          <rect x="20" y="34" width="820" height="12" fill="#181715"/>
          <text x="36" y="35" font-size="13" font-weight="500" fill="#faf9f5">物业报修管理系统 · 跨职能系统流程图</text>

          <!-- Column headers -->
          <rect x="64" y="46" width="776" height="30" fill="#efe9de" stroke="#d9d0c5" stroke-width="1"/>
          <text x="161" y="65" text-anchor="middle" font-size="12.5" font-weight="600" fill="#141413">业主端</text>
          <text x="355" y="65" text-anchor="middle" font-size="12.5" font-weight="600" fill="#141413">客服端</text>
          <text x="549" y="65" text-anchor="middle" font-size="12.5" font-weight="600" fill="#141413">维修端</text>
          <text x="743" y="65" text-anchor="middle" font-size="12.5" font-weight="600" fill="#141413">管理端</text>

          <!-- Vertical lane dividers -->
          <line x1="64" y1="46" x2="64" y2="646" stroke="#c8bfb4" stroke-width="1.2"/>
          <line x1="258" y1="46" x2="258" y2="646" stroke="#c8bfb4" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="452" y1="46" x2="452" y2="646" stroke="#c8bfb4" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="646" y1="46" x2="646" y2="646" stroke="#c8bfb4" stroke-width="1.2" stroke-dasharray="4 3"/>

          <!-- Horizontal phase dividers -->
          <line x1="20" y1="226" x2="840" y2="226" stroke="#c8bfb4" stroke-width="1.2"/>
          <line x1="20" y1="376" x2="840" y2="376" stroke="#c8bfb4" stroke-width="1.2"/>
          <line x1="20" y1="516" x2="840" y2="516" stroke="#c8bfb4" stroke-width="1.2"/>

          <!-- Phase vertical labels -->
          ${renderVerticalText(42, 152, '业主报修', 12, '#6c6a64', 16)}
          ${renderVerticalText(42, 302, '客服接单', 12, '#6c6a64', 16)}
          ${renderVerticalText(42, 446, '维修管理', 12, '#6c6a64', 16)}
          ${renderVerticalText(42, 582, '基础数据', 12, '#6c6a64', 16)}

          <!-- Phase 1: 业主报修 -->
          ${box(106, 92, 110, 32, '录入报修信息')}
          ${box(106, 138, 110, 32, '上传报修照片')}
          ${box(106, 184, 110, 32, '生成报修单')}
          <line x1="161" y1="124" x2="161" y2="136" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
          <line x1="161" y1="170" x2="161" y2="182" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>

          <!-- Cross lane: 生成报修单 -> 查询报修单 -->
          <path d="M 216 200 L 355 200 L 355 240" fill="none" stroke="#cc785c" stroke-width="1.6" marker-end="url(#arrow-coral)"/>

          <!-- Phase 2: 客服接单 -->
          ${box(300, 242, 110, 32, '查询报修单')}
          ${box(300, 288, 110, 32, '指定维修人员')}
          ${box(300, 334, 110, 32, '生成维修单')}
          <line x1="355" y1="274" x2="355" y2="286" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
          <line x1="355" y1="320" x2="355" y2="332" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>

          <!-- Cross lane: 生成维修单 -> 查询维修单 -->
          <path d="M 410 350 L 549 350 L 549 390" fill="none" stroke="#cc785c" stroke-width="1.6" marker-end="url(#arrow-coral)"/>

          <!-- Phase 3: 维修管理 -->
          ${box(494, 392, 110, 32, '查询维修单')}
          ${box(489, 434, 120, 36, '录入维修情况并', '上传照片')}
          ${box(494, 478, 110, 30, '查询维修评价')}
          <line x1="549" y1="424" x2="549" y2="432" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>

          <!-- Cross lane: 录入维修情况 -> 业主查看维修结果 -> 打分 -> 维修查询维修评价 -->
          ${box(106, 436, 110, 32, '查看维修结果')}
          ${box(106, 478, 110, 30, '维修情况打分')}
          <path d="M 489 452 L 218 452" fill="none" stroke="#cc785c" stroke-width="1.6" marker-end="url(#arrow-coral)"/>
          <line x1="161" y1="468" x2="161" y2="476" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
          <path d="M 216 493 L 492 493" fill="none" stroke="#cc785c" stroke-width="1.6" marker-end="url(#arrow-coral)"/>

          <!-- Phase 4: 基础数据 -->
          ${box(678, 528, 130, 30, '维护业主基本信息')}
          ${box(678, 568, 130, 30, '维护维修人员信息')}
          ${box(678, 608, 130, 30, '维护客服人员信息')}
          <line x1="743" y1="558" x2="743" y2="566" stroke="#3d3d3a" stroke-width="1.3" stroke-dasharray="3 2" marker-end="url(#arrow-ink)"/>
          <line x1="743" y1="598" x2="743" y2="606" stroke="#3d3d3a" stroke-width="1.3" stroke-dasharray="3 2" marker-end="url(#arrow-ink)"/>
        </svg>
      </div>
    `;
  }

  function renderDFD(level) {
    if (level === 0) {
      return `
        <div class="diagram-subcard">
          <div class="diagram-subhead">
            <span class="diagram-badge">（1）高层数据流图（0 层 DFD）</span>
            <span class="diagram-caption">将整个系统视作单一加工，标明系统与 4 个外部实体间的输入输出数据流</span>
          </div>
          <svg viewBox="0 0 820 420" class="diagram-svg" role="img" aria-label="0层高层数据流图">
            ${defsMarkup()}
            <!-- Center process -->
            <rect x="315" y="155" width="190" height="106" rx="18" fill="#cc785c" stroke="#a9583e" stroke-width="2"/>
            <text x="410" y="201" text-anchor="middle" font-size="18" font-weight="500" fill="#ffffff">物业报修</text>
            <text x="410" y="226" text-anchor="middle" font-size="18" font-weight="500" fill="#ffffff">管理系统</text>

            <!-- Top external entity: 客服 -->
            <rect x="330" y="22" width="160" height="54" rx="4" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
            <text x="410" y="54" text-anchor="middle" font-size="14" font-weight="500" fill="#141413">客服</text>

            <line x1="362" y1="155" x2="362" y2="78" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <rect x="320" y="106" width="84" height="18" rx="4" fill="#faf9f5"/><text x="362" y="119" text-anchor="middle" font-size="11" fill="#3d3d3a">报修单及附件</text>

            <line x1="410" y1="76" x2="410" y2="153" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <rect x="387" y="88" width="46" height="18" rx="4" fill="#faf9f5"/><text x="410" y="101" text-anchor="middle" font-size="11" fill="#3d3d3a">维修单</text>

            <line x1="458" y1="155" x2="458" y2="78" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <rect x="430" y="122" width="56" height="18" rx="4" fill="#faf9f5"/><text x="458" y="135" text-anchor="middle" font-size="11" fill="#3d3d3a">评价信息</text>

            <!-- Left external entity: 业主 -->
            <rect x="36" y="176" width="108" height="64" rx="4" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
            <text x="90" y="213" text-anchor="middle" font-size="14" font-weight="500" fill="#141413">业主</text>

            <line x1="144" y1="186" x2="313" y2="186" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <rect x="182" y="175" width="90" height="18" rx="4" fill="#faf9f5"/><text x="227" y="188" text-anchor="middle" font-size="11" fill="#3d3d3a">报修单及附件</text>

            <line x1="315" y1="210" x2="146" y2="210" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <rect x="172" y="200" width="110" height="18" rx="4" fill="#faf9f5"/><text x="227" y="213" text-anchor="middle" font-size="11" fill="#3d3d3a">维修单及维修情况</text>

            <line x1="144" y1="234" x2="313" y2="234" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <rect x="196" y="224" width="62" height="18" rx="4" fill="#faf9f5"/><text x="227" y="237" text-anchor="middle" font-size="11" fill="#3d3d3a">评价信息</text>

            <!-- Right external entity: 管理 -->
            <rect x="676" y="176" width="108" height="64" rx="4" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
            <text x="730" y="213" text-anchor="middle" font-size="14" font-weight="500" fill="#141413">管理</text>

            <line x1="676" y1="186" x2="507" y2="186" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <rect x="546" y="175" width="90" height="18" rx="4" fill="#faf9f5"/><text x="591" y="188" text-anchor="middle" font-size="11" fill="#3d3d3a">业主基本信息</text>

            <line x1="676" y1="210" x2="507" y2="210" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <rect x="546" y="200" width="90" height="18" rx="4" fill="#faf9f5"/><text x="591" y="213" text-anchor="middle" font-size="11" fill="#3d3d3a">维修人员信息</text>

            <line x1="676" y1="234" x2="507" y2="234" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <rect x="546" y="224" width="90" height="18" rx="4" fill="#faf9f5"/><text x="591" y="237" text-anchor="middle" font-size="11" fill="#3d3d3a">客服人员信息</text>

            <!-- Bottom external entity: 维修人员 -->
            <rect x="304" y="352" width="212" height="52" rx="4" fill="#faf9f5" stroke="#141413" stroke-width="1.5"/>
            <text x="410" y="383" text-anchor="middle" font-size="14" font-weight="500" fill="#141413">维修人员</text>

            <line x1="330" y1="261" x2="330" y2="350" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <rect x="291" y="274" width="78" height="18" rx="4" fill="#faf9f5" fill-opacity="0.96"/><text x="330" y="287" text-anchor="middle" font-size="10.5" fill="#3d3d3a">报修单及附件</text>

            <line x1="382" y1="261" x2="382" y2="350" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <rect x="360" y="304" width="44" height="18" rx="4" fill="#faf9f5" fill-opacity="0.96"/><text x="382" y="317" text-anchor="middle" font-size="10.5" fill="#3d3d3a">维修单</text>

            <line x1="438" y1="352" x2="438" y2="263" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <rect x="394" y="276" width="88" height="28" rx="4" fill="#faf9f5" fill-opacity="0.96"/>
            <text x="438" y="288" text-anchor="middle" font-size="10" fill="#3d3d3a">维修单</text>
            <text x="438" y="300" text-anchor="middle" font-size="9" fill="#6c6a64">(维修内容及附件)</text>

            <line x1="494" y1="261" x2="494" y2="350" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <rect x="466" y="316" width="56" height="18" rx="4" fill="#faf9f5" fill-opacity="0.96"/><text x="494" y="329" text-anchor="middle" font-size="10.5" fill="#3d3d3a">评价信息</text>
          </svg>
        </div>
      `;
    }

    if (level === 1) {
      const store = (x, y, w, h, label) => `
        <g>
          <line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="#141413" stroke-width="1.4"/>
          <line x1="${x}" y1="${y + h}" x2="${x + w}" y2="${y + h}" stroke="#141413" stroke-width="1.4"/>
          <text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="11.5" fill="#141413">${label}</text>
        </g>
      `;
      const entity = (x, y, w, h, label) => `
        <g>
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#252320"/>
          <text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="12" fill="#faf9f5">${label}</text>
        </g>
      `;
      const proc = (x, y, w, h, label) => `
        <g>
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#efe9de" stroke="#cc785c" stroke-width="1.5"/>
          <text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="12" font-weight="500" fill="#141413">${label}</text>
        </g>
      `;
      return `
        <div class="diagram-subcard">
          <div class="diagram-subhead">
            <span class="diagram-badge">（2）1 层数据流图</span>
            <span class="diagram-caption">分解细度：对某一实体的操作作为一个功能加工</span>
          </div>
          <svg viewBox="0 0 820 430" class="diagram-svg" role="img" aria-label="1层数据流图">
            ${defsMarkup()}
            <!-- Row 1: 业主 -> 业主报修 -> 报修单及附件 -->
            ${entity(42, 24, 78, 32, '业主')}
            <line x1="120" y1="40" x2="188" y2="40" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            ${proc(190, 22, 114, 36, '业主报修')}
            <line x1="304" y1="40" x2="394" y2="40" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <text x="349" y="34" text-anchor="middle" font-size="10.5" fill="#6c6a64">报修单及附件</text>
            ${store(396, 24, 130, 32, '报修单及附件')}
            <line x1="30" y1="80" x2="790" y2="80" stroke="#e6dfd8" stroke-dasharray="5 4"/>

            <!-- Row 2: 客服 + 报修单及附件 -> 生成维修单 -> 维修单 -->
            ${store(182, 96, 130, 30, '报修单及附件')}
            <line x1="247" y1="126" x2="247" y2="148" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
            <text x="292" y="140" font-size="10" fill="#6c6a64">报修单及附件</text>
            ${entity(42, 152, 78, 32, '客服')}
            <line x1="120" y1="168" x2="188" y2="168" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            ${proc(190, 150, 114, 36, '生成维修单')}
            <line x1="304" y1="168" x2="394" y2="168" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <text x="349" y="162" text-anchor="middle" font-size="10.5" fill="#6c6a64">维修单</text>
            ${store(396, 152, 120, 32, '维修单')}
            <line x1="30" y1="204" x2="790" y2="204" stroke="#e6dfd8" stroke-dasharray="5 4"/>

            <!-- Row 3: 维修人员 + 维修单 -> 录入维修情况 -> 维修单（维修情况）及附件 -->
            ${store(192, 220, 110, 30, '维修单')}
            <line x1="247" y1="250" x2="247" y2="272" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
            <text x="275" y="264" font-size="10" fill="#6c6a64">维修单</text>
            ${entity(42, 276, 78, 32, '维修人员')}
            <line x1="120" y1="292" x2="188" y2="292" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            ${proc(190, 274, 114, 36, '录入维修情况')}
            <line x1="304" y1="292" x2="410" y2="292" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            <text x="357" y="286" text-anchor="middle" font-size="10.5" fill="#6c6a64">维修情况及图片</text>
            ${store(412, 276, 190, 32, '维修单（维修情况）及附件')}
            <line x1="30" y1="328" x2="790" y2="328" stroke="#e6dfd8" stroke-dasharray="5 4"/>

            <!-- Row 4: 业主 -> 评价和打分 -> 评价和分值 -> 查询评价和分值 -> 维修人员 -->
            ${store(164, 340, 166, 30, '维修单（维修情况）及图片')}
            <line x1="247" y1="370" x2="247" y2="386" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
            ${entity(42, 388, 78, 32, '业主')}
            <line x1="120" y1="404" x2="188" y2="404" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            ${proc(190, 386, 114, 34, '评价和打分')}
            <path d="M 304 403 L 444 403 L 444 374" fill="none" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
            <text x="372" y="396" text-anchor="middle" font-size="10" fill="#6c6a64">评价和分值</text>
            ${store(390, 340, 110, 30, '评价和分值')}
            <path d="M 500 355 L 592 355 L 592 384" fill="none" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
            ${proc(536, 386, 114, 34, '查询评价和分值')}
            <line x1="650" y1="404" x2="704" y2="404" stroke="#3d3d3a" stroke-width="1.4" marker-end="url(#arrow-ink)"/>
            ${entity(706, 388, 78, 32, '维修人员')}
          </svg>
        </div>
      `;
    }

    // Level 2 DFD
    const s2 = (x, y, w, label) => `
      <g>
        <line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="#141413" stroke-width="1.3"/>
        <line x1="${x}" y1="${y + 26}" x2="${x + w}" y2="${y + 26}" stroke="#141413" stroke-width="1.3"/>
        <text x="${x + w / 2}" y="${y + 17}" text-anchor="middle" font-size="10.5" fill="#141413">${label}</text>
      </g>
    `;
    const e2 = (x, y, label) => `
      <g>
        <rect x="${x}" y="${y}" width="66" height="28" rx="4" fill="#252320"/>
        <text x="${x + 33}" y="${y + 18}" text-anchor="middle" font-size="11" fill="#faf9f5">${label}</text>
      </g>
    `;
    const p2 = (x, y, w, label) => `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="28" rx="10" fill="#efe9de" stroke="#cc785c" stroke-width="1.3"/>
        <text x="${x + w / 2}" y="${y + 18}" text-anchor="middle" font-size="11" fill="#141413">${label}</text>
      </g>
    `;
    return `
      <div class="diagram-subcard">
        <div class="diagram-subhead">
          <span class="diagram-badge">（3）2 层数据流图</span>
          <span class="diagram-caption">将 1 层功能进一步拆解到与功能级用例一一对应的细粒度加工步骤</span>
        </div>
        <svg viewBox="0 0 860 410" class="diagram-svg" role="img" aria-label="2层数据流图">
          ${defsMarkup()}
          <!-- Lane 1: 业主报修流转至客服 -->
          ${e2(20, 56, '业主')}
          <line x1="86" y1="70" x2="118" y2="70" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${p2(120, 56, 94, '录入报修内容')}
          <line x1="214" y1="70" x2="254" y2="70" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${p2(256, 56, 94, '上传报修附件')}
          <line x1="350" y1="70" x2="390" y2="70" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${p2(392, 56, 86, '提交报修单')}
          ${s2(490, 12, 108, '报修单及附件')}
          <path d="M 478 70 L 520 70 L 520 40" fill="none" stroke="#3d3d3a" stroke-width="1.2" marker-end="url(#arrow-ink)"/>
          <path d="M 564 38 L 564 70 L 606 70" fill="none" stroke="#3d3d3a" stroke-width="1.2" marker-end="url(#arrow-ink)"/>
          ${p2(608, 56, 86, '查询报修单')}
          <line x1="694" y1="70" x2="758" y2="70" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${e2(760, 56, '客服')}
          <line x1="20" y1="102" x2="840" y2="102" stroke="#e6dfd8" stroke-dasharray="4 4"/>

          <!-- Lane 2: 客服派单至维修人员 -->
          ${e2(20, 154, '客服')}
          <line x1="86" y1="168" x2="122" y2="168" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${p2(124, 154, 110, '查询报修单及附件')}
          ${s2(190, 112, 108, '报修单及附件')}
          <line x1="220" y1="138" x2="220" y2="152" stroke="#3d3d3a" stroke-width="1.2" marker-end="url(#arrow-ink)"/>
          <line x1="234" y1="168" x2="294" y2="168" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${p2(296, 154, 92, '指定维修人员')}
          <line x1="388" y1="168" x2="438" y2="168" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${p2(440, 154, 86, '生成维修单')}
          ${s2(544, 112, 82, '维修单')}
          <path d="M 526 168 L 568 168 L 568 140" fill="none" stroke="#3d3d3a" stroke-width="1.2" marker-end="url(#arrow-ink)"/>
          <path d="M 604 138 L 604 168 L 634 168" fill="none" stroke="#3d3d3a" stroke-width="1.2" marker-end="url(#arrow-ink)"/>
          ${p2(636, 154, 86, '查询维修单')}
          <line x1="722" y1="168" x2="758" y2="168" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${e2(760, 154, '维修人员')}
          <line x1="20" y1="200" x2="840" y2="200" stroke="#e6dfd8" stroke-dasharray="4 4"/>

          <!-- Lane 3: 维修人员录入结果 -> 业主查看 -->
          ${e2(20, 256, '维修人员')}
          <line x1="86" y1="270" x2="122" y2="270" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${p2(124, 256, 86, '查询维修单')}
          ${s2(180, 212, 134, '维修单及报修附件')}
          <line x1="196" y1="238" x2="196" y2="254" stroke="#3d3d3a" stroke-width="1.2" marker-end="url(#arrow-ink)"/>
          <line x1="210" y1="270" x2="262" y2="270" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${p2(264, 256, 92, '录入维修情况')}
          <line x1="356" y1="270" x2="404" y2="270" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${p2(406, 256, 92, '上传维修图片')}
          ${s2(490, 212, 166, '维修单（维修情况）及图片')}
          <path d="M 498 270 L 544 270 L 544 240" fill="none" stroke="#3d3d3a" stroke-width="1.2" marker-end="url(#arrow-ink)"/>
          <path d="M 604 238 L 604 270 L 634 270" fill="none" stroke="#3d3d3a" stroke-width="1.2" marker-end="url(#arrow-ink)"/>
          ${p2(636, 256, 90, '查询维修情况')}
          <line x1="726" y1="270" x2="758" y2="270" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${e2(760, 256, '业主')}
          <line x1="20" y1="302" x2="840" y2="302" stroke="#e6dfd8" stroke-dasharray="4 4"/>

          <!-- Lane 4: 业主评价打分 -> 维修人员查看 -->
          ${e2(20, 358, '业主')}
          <line x1="86" y1="372" x2="132" y2="372" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${p2(134, 358, 90, '查询维修单')}
          ${s2(190, 314, 134, '维修单及维修附件')}
          <line x1="208" y1="340" x2="208" y2="356" stroke="#3d3d3a" stroke-width="1.2" marker-end="url(#arrow-ink)"/>
          <line x1="224" y1="372" x2="294" y2="372" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${p2(296, 358, 102, '录入评价和打分')}
          ${s2(436, 314, 102, '评价和分值')}
          <path d="M 398 372 L 466 372 L 466 342" fill="none" stroke="#3d3d3a" stroke-width="1.2" marker-end="url(#arrow-ink)"/>
          <path d="M 510 340 L 510 372 L 546 372" fill="none" stroke="#3d3d3a" stroke-width="1.2" marker-end="url(#arrow-ink)"/>
          ${p2(548, 358, 106, '查询评价和分值')}
          <line x1="654" y1="372" x2="758" y2="372" stroke="#3d3d3a" stroke-width="1.3" marker-end="url(#arrow-ink)"/>
          ${e2(760, 358, '维修人员')}
        </svg>
      </div>
    `;
  }

  function renderER() {
    const entityBox = (x, y, w, h, label) => `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#faf9f5" stroke="#141413" stroke-width="1.6"/>
        <text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="12" font-weight="600" fill="#141413">${label}</text>
      </g>
    `;
    const diamond = (cx, cy, label) => `
      <g>
        <polygon points="${cx},${cy - 18} ${cx + 30},${cy} ${cx},${cy + 18} ${cx - 30},${cy}" fill="#efe9de" stroke="#cc785c" stroke-width="1.3"/>
        <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="10.5" font-weight="500" fill="#141413">${label}</text>
      </g>
    `;
    const attr = (cx, cy, label, kind) => {
      const fill = kind === 'pk' ? '#2f7d44' : kind === 'fk' ? '#2c6aa0' : '#faf9f5';
      const stroke = kind === 'pk' ? '#225d32' : kind === 'fk' ? '#1f4f7a' : '#8e8b82';
      const text = kind === 'pk' || kind === 'fk' ? '#ffffff' : '#3d3d3a';
      const rx = Math.max(30, label.length * 5.8 + 10);
      return `
        <g>
          <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="13" fill="${fill}" stroke="${stroke}" stroke-width="1.1"/>
          <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="10" fill="${text}">${label}</text>
        </g>
      `;
    };
    const card = (x, y, txt) => `
      <rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="3" fill="#faf9f5" stroke="#c8bfb4" stroke-width="0.9"/>
      <text x="${x}" y="${y + 3.5}" text-anchor="middle" font-size="10" font-weight="600" fill="#cc785c">${txt}</text>
    `;

    return `
      <div class="diagram-subcard">
        <div class="diagram-subhead">
          <span class="diagram-badge">实体关系图（E-R 图）</span>
          <span class="diagram-caption">绿色椭圆为主键（PK），蓝色椭圆为外键（FK），方框标示 1:N / 1:1 映射基数</span>
        </div>
        <svg viewBox="0 0 940 500" class="diagram-svg" role="img" aria-label="物业报修管理系统实体关系图">
          <!-- Legend -->
          <g transform="translate(24, 18)">
            <rect x="0" y="0" width="214" height="32" rx="8" fill="#efe9de" stroke="#e6dfd8"/>
            <circle cx="18" cy="16" r="6" fill="#2f7d44"/><text x="30" y="20" font-size="11" fill="#141413">绿色表示主键</text>
            <circle cx="118" cy="16" r="6" fill="#2c6aa0"/><text x="130" y="20" font-size="11" fill="#141413">蓝色表示外键</text>
          </g>

          <!-- Attribute lines (drawn behind nodes) -->
          <!-- 业主信息 attrs -->
          <line x1="210" y1="145" x2="105" y2="112" stroke="#b5ada3" stroke-width="1"/>
          <line x1="210" y1="145" x2="132" y2="80" stroke="#b5ada3" stroke-width="1"/>
          <line x1="210" y1="145" x2="196" y2="62" stroke="#b5ada3" stroke-width="1"/>
          <line x1="210" y1="145" x2="262" y2="70" stroke="#b5ada3" stroke-width="1"/>
          <line x1="210" y1="145" x2="294" y2="104" stroke="#b5ada3" stroke-width="1"/>
          <line x1="210" y1="145" x2="294" y2="138" stroke="#b5ada3" stroke-width="1"/>

          <!-- 客服人员 attrs -->
          <line x1="418" y1="145" x2="368" y2="82" stroke="#b5ada3" stroke-width="1"/>
          <line x1="418" y1="145" x2="424" y2="58" stroke="#b5ada3" stroke-width="1"/>
          <line x1="418" y1="145" x2="482" y2="82" stroke="#b5ada3" stroke-width="1"/>

          <!-- 评价信息 attrs -->
          <line x1="590" y1="145" x2="540" y2="96" stroke="#b5ada3" stroke-width="1"/>
          <line x1="590" y1="145" x2="572" y2="58" stroke="#b5ada3" stroke-width="1"/>
          <line x1="590" y1="145" x2="640" y2="58" stroke="#b5ada3" stroke-width="1"/>
          <line x1="590" y1="145" x2="652" y2="102" stroke="#b5ada3" stroke-width="1"/>

          <!-- 维修人员 attrs -->
          <line x1="770" y1="145" x2="720" y2="84" stroke="#b5ada3" stroke-width="1"/>
          <line x1="770" y1="145" x2="782" y2="60" stroke="#b5ada3" stroke-width="1"/>
          <line x1="770" y1="145" x2="846" y2="86" stroke="#b5ada3" stroke-width="1"/>

          <!-- 报修单附件 attrs -->
          <line x1="158" y1="330" x2="70" y2="288" stroke="#b5ada3" stroke-width="1"/>
          <line x1="158" y1="330" x2="70" y2="332" stroke="#b5ada3" stroke-width="1"/>
          <line x1="158" y1="330" x2="70" y2="376" stroke="#b5ada3" stroke-width="1"/>

          <!-- 报修单 attrs -->
          <line x1="358" y1="330" x2="256" y2="404" stroke="#b5ada3" stroke-width="1"/>
          <line x1="358" y1="330" x2="274" y2="444" stroke="#b5ada3" stroke-width="1"/>
          <line x1="358" y1="330" x2="332" y2="466" stroke="#b5ada3" stroke-width="1"/>
          <line x1="358" y1="330" x2="394" y2="466" stroke="#b5ada3" stroke-width="1"/>
          <line x1="358" y1="330" x2="432" y2="438" stroke="#b5ada3" stroke-width="1"/>
          <line x1="358" y1="330" x2="426" y2="394" stroke="#b5ada3" stroke-width="1"/>

          <!-- 维修单 attrs -->
          <line x1="608" y1="330" x2="534" y2="400" stroke="#b5ada3" stroke-width="1"/>
          <line x1="608" y1="330" x2="544" y2="444" stroke="#b5ada3" stroke-width="1"/>
          <line x1="608" y1="330" x2="604" y2="466" stroke="#b5ada3" stroke-width="1"/>
          <line x1="608" y1="330" x2="664" y2="460" stroke="#b5ada3" stroke-width="1"/>
          <line x1="608" y1="330" x2="718" y2="436" stroke="#b5ada3" stroke-width="1"/>
          <line x1="608" y1="330" x2="720" y2="394" stroke="#b5ada3" stroke-width="1"/>

          <!-- 维修单附件 attrs -->
          <line x1="802" y1="330" x2="878" y2="288" stroke="#b5ada3" stroke-width="1"/>
          <line x1="802" y1="330" x2="878" y2="332" stroke="#b5ada3" stroke-width="1"/>
          <line x1="802" y1="330" x2="878" y2="376" stroke="#b5ada3" stroke-width="1"/>

          <!-- Relationship lines -->
          <line x1="210" y1="165" x2="342" y2="310" stroke="#3d3d3a" stroke-width="1.3"/>
          <line x1="418" y1="165" x2="366" y2="310" stroke="#3d3d3a" stroke-width="1.3"/>
          <line x1="590" y1="165" x2="604" y2="310" stroke="#3d3d3a" stroke-width="1.3"/>
          <line x1="770" y1="165" x2="626" y2="310" stroke="#3d3d3a" stroke-width="1.3"/>
          <line x1="204" y1="330" x2="316" y2="330" stroke="#3d3d3a" stroke-width="1.3"/>
          <line x1="400" y1="330" x2="566" y2="330" stroke="#3d3d3a" stroke-width="1.3"/>
          <line x1="650" y1="330" x2="754" y2="330" stroke="#3d3d3a" stroke-width="1.3"/>

          <!-- Relationship diamonds -->
          ${diamond(276, 236, '报修')}
          ${diamond(394, 236, '接单')}
          ${diamond(598, 236, '评价')}
          ${diamond(700, 236, '维修')}
          ${diamond(260, 330, '上传')}
          ${diamond(484, 330, '转交')}
          ${diamond(702, 330, '上传')}

          <!-- Cardinalities -->
          ${card(244, 198, '1')} ${card(314, 282, 'N')}
          ${card(406, 198, '1')} ${card(380, 282, 'N')}
          ${card(594, 198, 'N')} ${card(602, 282, '1')}
          ${card(738, 198, '1')} ${card(662, 282, 'N')}
          ${card(218, 330, 'N')} ${card(302, 330, '1')}
          ${card(426, 330, '1')} ${card(542, 330, '1')}
          ${card(662, 330, '1')} ${card(742, 330, 'N')}

          <!-- 8 Entities -->
          ${entityBox(168, 128, 84, 36, '业主信息')}
          ${entityBox(376, 128, 84, 36, '客服人员')}
          ${entityBox(548, 128, 84, 36, '评价信息')}
          ${entityBox(728, 128, 84, 36, '维修人员')}
          ${entityBox(112, 312, 92, 36, '报修单附件')}
          ${entityBox(316, 312, 84, 36, '报修单')}
          ${entityBox(566, 312, 84, 36, '维修单')}
          ${entityBox(754, 312, 92, 36, '维修单附件')}

          <!-- Attributes -->
          ${attr(100, 112, '业主编号', 'pk')}
          ${attr(128, 78, '业主姓名')}
          ${attr(196, 56, '业主联系电话')}
          ${attr(268, 68, '栋号')}
          ${attr(300, 102, '单元')}
          ${attr(300, 138, '房号')}

          ${attr(366, 80, '客服人员编号', 'pk')}
          ${attr(428, 52, '客服人员姓名')}
          ${attr(488, 82, '客服联系电话')}

          ${attr(538, 96, '评价编号', 'pk')}
          ${attr(574, 54, '维修单编号', 'fk')}
          ${attr(644, 54, '业主编号', 'fk')}
          ${attr(662, 100, '评分')}

          ${attr(718, 84, '维修人员编号', 'pk')}
          ${attr(786, 56, '维修人员姓名')}
          ${attr(854, 86, '维修联系电话')}

          ${attr(66, 286, '报修附件编号', 'pk')}
          ${attr(66, 332, '报修单编号', 'fk')}
          ${attr(66, 378, '报修图片')}

          ${attr(246, 404, '报修单编号', 'pk')}
          ${attr(268, 444, '业主编号', 'fk')}
          ${attr(332, 472, '报修日期')}
          ${attr(398, 472, '报修地点')}
          ${attr(432, 438, '报修内容')}
          ${attr(426, 394, '客服人员编号', 'fk')}

          ${attr(534, 400, '维修单编号', 'pk')}
          ${attr(542, 444, '报修单编号', 'fk')}
          ${attr(604, 472, '维修日期')}
          ${attr(668, 464, '维修状态')}
          ${attr(724, 438, '维修内容')}
          ${attr(724, 394, '维修人员编号', 'fk')}

          ${attr(878, 286, '维修附件编号', 'pk')}
          ${attr(878, 332, '维修单编号', 'fk')}
          ${attr(878, 378, '维修图片')}
        </svg>
      </div>
    `;
  }

  function renderHIPO() {
    const node = (x, y, w, h, label, tone) => {
      const fills = {
        root: { bg: '#181715', stroke: '#141413', text: '#faf9f5' },
        cat: { bg: '#efe9de', stroke: '#c8bfb4', text: '#141413' },
        entity: { bg: '#2f7d44', stroke: '#225d32', text: '#ffffff' },
        leaf: { bg: '#faf9f5', stroke: '#8e8b82', text: '#252523' }
      };
      const s = fills[tone] || fills.leaf;
      return `
        <g>
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${s.bg}" stroke="${s.stroke}" stroke-width="1.3"/>
          <text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="11.5" font-weight="${tone === 'entity' || tone === 'root' ? '500' : '400'}" fill="${s.text}">${label}</text>
        </g>
      `;
    };

    const leafV = (x, y, w, h, text, tone) => {
      const s = tone === 'entity'
        ? { bg: '#2f7d44', stroke: '#225d32', text: '#ffffff' }
        : { bg: '#faf9f5', stroke: '#8e8b82', text: '#252523' };
      return `
        <g>
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${s.bg}" stroke="${s.stroke}" stroke-width="1.2"/>
          ${renderVerticalText(x + w / 2, y + h / 2, text, 11, s.text, 13.5)}
        </g>
      `;
    };

    return `
      <div class="diagram-subcard">
        <div class="diagram-subhead">
          <span class="diagram-badge">功能结构层次图（HIPO）</span>
          <span class="diagram-caption">绿色标色节点表示“对某一实体的独立功能”，下级为功能分解，上级为角色端分类</span>
        </div>
        <svg viewBox="0 0 920 340" class="diagram-svg" role="img" aria-label="物业报修管理系统功能结构层次图">
          <!-- Level 0 -> Level 1 connectors -->
          <line x1="460" y1="50" x2="460" y2="70" stroke="#6c6a64" stroke-width="1.3"/>
          <line x1="150" y1="70" x2="795" y2="70" stroke="#6c6a64" stroke-width="1.3"/>
          <line x1="150" y1="70" x2="150" y2="90" stroke="#6c6a64" stroke-width="1.3"/>
          <line x1="395" y1="70" x2="395" y2="90" stroke="#6c6a64" stroke-width="1.3"/>
          <line x1="600" y1="70" x2="600" y2="90" stroke="#6c6a64" stroke-width="1.3"/>
          <line x1="795" y1="70" x2="795" y2="90" stroke="#6c6a64" stroke-width="1.3"/>

          <!-- Level 1 -> Level 2 connectors -->
          <line x1="150" y1="122" x2="150" y2="140" stroke="#6c6a64" stroke-width="1.2"/>
          <line x1="90" y1="140" x2="225" y2="140" stroke="#6c6a64" stroke-width="1.2"/>
          <line x1="90" y1="140" x2="90" y2="158" stroke="#6c6a64" stroke-width="1.2"/>
          <line x1="225" y1="140" x2="225" y2="158" stroke="#6c6a64" stroke-width="1.2"/>

          <line x1="395" y1="122" x2="395" y2="158" stroke="#6c6a64" stroke-width="1.2"/>

          <line x1="600" y1="122" x2="600" y2="140" stroke="#6c6a64" stroke-width="1.2"/>
          <line x1="550" y1="140" x2="660" y2="140" stroke="#6c6a64" stroke-width="1.2"/>
          <line x1="550" y1="140" x2="550" y2="158" stroke="#6c6a64" stroke-width="1.2"/>
          <line x1="660" y1="140" x2="660" y2="158" stroke="#6c6a64" stroke-width="1.2"/>

          <line x1="795" y1="122" x2="795" y2="158" stroke="#6c6a64" stroke-width="1.2"/>

          <!-- Level 2 -> Level 3 connectors -->
          <!-- 业主报修 -> 3 leaves -->
          <line x1="90" y1="190" x2="90" y2="210" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="42" y1="210" x2="138" y2="210" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="42" y1="210" x2="42" y2="228" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="90" y1="210" x2="90" y2="228" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="138" y1="210" x2="138" y2="228" stroke="#8e8b82" stroke-width="1.1"/>

          <!-- 评价打分 -> 2 leaves -->
          <line x1="225" y1="190" x2="225" y2="210" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="200" y1="210" x2="250" y2="210" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="200" y1="210" x2="200" y2="228" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="250" y1="210" x2="250" y2="228" stroke="#8e8b82" stroke-width="1.1"/>

          <!-- 报修接单 -> 3 leaves -->
          <line x1="395" y1="190" x2="395" y2="210" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="347" y1="210" x2="443" y2="210" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="347" y1="210" x2="347" y2="228" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="395" y1="210" x2="395" y2="228" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="443" y1="210" x2="443" y2="228" stroke="#8e8b82" stroke-width="1.1"/>

          <!-- 维修管理 -> 3 leaves -->
          <line x1="550" y1="190" x2="550" y2="210" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="502" y1="210" x2="598" y2="210" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="502" y1="210" x2="502" y2="228" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="550" y1="210" x2="550" y2="228" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="598" y1="210" x2="598" y2="228" stroke="#8e8b82" stroke-width="1.1"/>

          <!-- 基础信息 -> 3 green entity leaves -->
          <line x1="795" y1="190" x2="795" y2="210" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="735" y1="210" x2="855" y2="210" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="735" y1="210" x2="735" y2="228" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="795" y1="210" x2="795" y2="228" stroke="#8e8b82" stroke-width="1.1"/>
          <line x1="855" y1="210" x2="855" y2="228" stroke="#8e8b82" stroke-width="1.1"/>

          <!-- Nodes -->
          ${node(330, 14, 260, 36, '物业报修管理系统', 'root')}

          ${node(96, 90, 108, 32, '业主端', 'cat')}
          ${node(341, 90, 108, 32, '客服端', 'cat')}
          ${node(546, 90, 108, 32, '维修端', 'cat')}
          ${node(741, 90, 108, 32, '管理端', 'cat')}

          ${node(46, 158, 88, 32, '业主报修', 'entity')}
          ${node(181, 158, 88, 32, '评价打分', 'entity')}
          ${node(351, 158, 88, 32, '报修接单', 'entity')}
          ${node(506, 158, 88, 32, '维修管理', 'entity')}
          ${node(616, 158, 88, 32, '查询评价打分', 'entity')}
          ${node(751, 158, 88, 32, '基础信息', 'cat')}

          ${leafV(24, 228, 36, 94, '录入报修内容')}
          ${leafV(72, 228, 36, 94, '上传图片')}
          ${leafV(120, 228, 36, 94, '提交报修单')}

          ${leafV(182, 228, 36, 94, '查询维修单')}
          ${leafV(232, 228, 36, 94, '评价打分')}

          ${leafV(329, 228, 36, 94, '查询报修单')}
          ${leafV(377, 228, 36, 94, '指定维修人员')}
          ${leafV(425, 228, 36, 94, '生成维修单')}

          ${leafV(484, 228, 36, 94, '查询维修单')}
          ${leafV(532, 228, 36, 94, '维修情况录入')}
          ${leafV(580, 228, 36, 94, '维修图片上传')}

          ${leafV(715, 228, 40, 94, '业主信息维护', 'entity')}
          ${leafV(775, 228, 40, 94, '客服信息维护', 'entity')}
          ${leafV(835, 228, 40, 94, '维修人员维护', 'entity')}
        </svg>
      </div>
    `;
  }

  window.SE_DIAGRAMS = {
    usecase: renderUseCase,
    swimlane: renderSwimlane,
    dfd: renderDFD,
    er: renderER,
    hipo: renderHIPO
  };
})();
