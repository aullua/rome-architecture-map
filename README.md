# 罗马建筑地图 · Rome Architecture Map

探索罗马的建筑，收藏旅行目的地，记录自己的到访足迹。项目收录 **108 处建筑与城市空间**。

Explore Rome’s architecture, save places you want to visit, and keep a personal travel journal. The map features **108 buildings and urban spaces**.

**[在线体验 · Explore the map →](https://aullua.github.io/rome-architecture-map/)**

## 功能 · Features

- **建筑探索 · Explore architecture**  
  查看建筑图片与信息，按时期、类型、遗产等级和建造时间筛选。  
  Discover buildings and filter them by historical period, type, heritage status, and construction dates.

- **收藏与打卡 · Wishlist & visits**  
  收藏想去的建筑，记录到访日期与备注，查看探索进度。  
  Save places to your wishlist, record visit dates and notes, and track your progress.

- **定位与导航 · Location & directions**  
  查找当前位置，从清单定位建筑，打开 Google Maps 步行路线。  
  Find your location, locate saved buildings on the map, and open walking directions in Google Maps.

- **记录备份 · Backup & restore**  
  免登录使用浏览器存储，支持 JSON 导入导出。  
  Use browser storage without signing in, and import or export records as JSON.

- **手机浏览 · Mobile layout**  
  筛选和清单面板可收起，界面支持中英文切换。  
  Collapse filters and lists on smaller screens, and switch between Chinese and English interface text.

## 技术实现 · Built with

前端使用 **HTML、CSS、原生 JavaScript 和 Leaflet**，通过 localStorage 保存游客记录。

The frontend uses **HTML, CSS, vanilla JavaScript, and Leaflet**, with guest records stored in localStorage.

可选的 **Python + SQLite 本地后端**支持注册登录、账号隔离和游客记录迁移，并提供 Docker 配置。

An optional **Python + SQLite local backend** provides registration, sign-in, per-account data isolation, and guest record migration. Docker configuration is included.

## 本地运行 · Run locally

仅体验地图：使用 VS Code 的 **Live Server** 打开 `index.html`。

For the map and guest features, open `index.html` with **Live Server** in VS Code.

体验账号功能：安装 Python 3.9+，在项目根目录运行：

For account features, install Python 3.9+ and run this command from the project root:

```sh
python3 backend/server.py
```

打开 **http://127.0.0.1:8000/** ，无需安装额外 Python 依赖。

Open **http://127.0.0.1:8000/**. No additional Python packages are required.

GitHub Pages 在线版使用游客模式，账号后端需要单独运行。不同网站或端口的浏览器记录不共享，迁移时请先导出再导入。

The GitHub Pages version runs in guest mode; account features require the backend. Browser records are separate across sites and ports, so export and import them when moving between versions.
