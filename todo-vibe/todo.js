'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function fail(message) {
  console.error(message);
  process.exit(1);
}

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, tasks: [] };
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.tasks)) {
      return { nextId: 1, tasks: [] };
    }
    const maxId = data.tasks.reduce((max, t) => Math.max(max, Number(t.id) || 0), 0);
    const nextId = typeof data.nextId === 'number' && data.nextId > maxId ? data.nextId : maxId + 1;
    return { nextId, tasks: data.tasks };
  } catch (err) {
    fail(`Không đọc được tệp dữ liệu: ${err.message}`);
  }
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function parseId(raw) {
  if (!raw || !/^\d+$/.test(raw)) return null;
  const num = Number(raw);
  return Number.isSafeInteger(num) && num >= 1 ? num : null;
}

function isValidDateString(str) {
  if (typeof str !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    return false;
  }
  const [y, m, d] = str.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function cmdAdd(args) {
  let name = null;
  let due = null;

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--due') {
      if (i + 1 >= args.length) {
        fail('Thiếu ngày hạn sau --due.');
      }
      due = args[i + 1];
      if (!isValidDateString(due)) {
        fail('Ngày hạn không hợp lệ. Dùng định dạng YYYY-MM-DD.');
      }
      i += 1;
    } else if (arg.startsWith('--due=')) {
      due = arg.slice('--due='.length);
      if (!isValidDateString(due)) {
        fail('Ngày hạn không hợp lệ. Dùng định dạng YYYY-MM-DD.');
      }
    } else if (name === null) {
      name = arg;
    } else {
      fail(`Tham số không hợp lệ: ${arg}`);
    }
  }

  if (typeof name !== 'string' || name.trim() === '') {
    fail('Tên việc không được rỗng.');
  }

  const data = loadData();
  const id = data.nextId;
  data.nextId += 1;
  const task = { id, name, done: false };
  if (due !== null) {
    task.due = due;
  }
  data.tasks.push(task);
  saveData(data);
  console.log(`Đã thêm #${id}: ${name}`);
}

function cmdList() {
  const data = loadData();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  const sorted = [...data.tasks].sort((a, b) => a.id - b.id);
  for (const task of sorted) {
    const mark = task.done ? 'x' : ' ';
    const dueSuffix = task.due ? ` (hạn ${task.due})` : '';
    console.log(`#${task.id} [${mark}] ${task.name}${dueSuffix}`);
  }
}

function cmdDone(args) {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Số việc không hợp lệ.');
  }
  const data = loadData();
  const task = data.tasks.find((t) => t.id === id);
  if (!task) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  task.done = true;
  saveData(data);
  console.log(`Đã xong #${id}: ${task.name}`);
}

function cmdRename(args) {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Số việc không hợp lệ.');
  }
  const newName = args[1];
  if (typeof newName !== 'string' || newName.trim() === '') {
    fail('Tên mới không được rỗng.');
  }
  const data = loadData();
  const task = data.tasks.find((t) => t.id === id);
  if (!task) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  task.name = newName;
  saveData(data);
  console.log(`Đã đổi tên #${id}: ${newName}`);
}

function cmdDelete(args) {
  const id = parseId(args[0]);
  if (id === null) {
    fail('Số việc không hợp lệ.');
  }
  const data = loadData();
  const idx = data.tasks.findIndex((t) => t.id === id);
  if (idx === -1) {
    fail(`Không tìm thấy việc #${id}.`);
  }
  const [removed] = data.tasks.splice(idx, 1);
  saveData(data);
  console.log(`Đã xóa #${id}: ${removed.name}`);
}

function main() {
  const [, , cmd, ...args] = process.argv;
  switch (cmd) {
    case 'add':
      cmdAdd(args);
      break;
    case 'list':
      cmdList();
      break;
    case 'done':
      cmdDone(args);
      break;
    case 'rename':
      cmdRename(args);
      break;
    case 'delete':
      cmdDelete(args);
      break;
    default:
      fail('Lệnh không hợp lệ. Dùng: add, list, done, rename, delete.');
  }
}

main();
