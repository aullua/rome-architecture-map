# 罗马建筑地图 · Rome Architecture Map

一个用于探索罗马建筑、收藏目的地和记录旅行足迹的交互式地图，收录 **108 处建筑与城市空间**。

**[在线体验 →](https://aullua.github.io/rome-architecture-map/)**

## 可以做什么

- **探索建筑**：查看建筑信息，按时期、类型、遗产等级和建造时间筛选。
- **收藏与打卡**：维护想去清单，记录到访日期和备注，查看探索进度。
- **定位与导航**：查找当前位置，打开目标建筑的 Google Maps 步行路线。
- **保存记录**：免登录使用浏览器存储，支持 JSON 导入导出。
- **手机浏览**：筛选和清单面板可收起，支持中英文界面。

## 技术实现

前端使用 **HTML、CSS、原生 JavaScript、Leaflet**，通过 localStorage 保存游客记录。

项目还提供可选的 **Python + SQLite 本地账号后端**，支持注册登录、账号隔离和游客记录迁移，并配有 Docker 配置。

## 本地运行

只体验地图：使用 VS Code 的 **Live Server** 打开 `index.html`。

体验本地账号功能：安装 Python 3.9+，在项目根目录运行：

```sh
python3 backend/server.py
```

打开 **http://127.0.0.1:8000/** ，无需安装额外 Python 依赖。

GitHub Pages 在线版使用游客模式，账号后端需要单独运行。不同网站或端口的浏览器记录不共享，迁移时请先导出再导入。
