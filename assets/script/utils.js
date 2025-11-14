// js/models/User.js
'use strict';

export class User {
  #id;
  #name;
  #userName;
  #email;

  constructor(id, name, userName, email) {
    this.#id = id;
    this.#name = name;
    this.#userName = userName;
    this.#email = email;
  }

  // Getters
  get id() {
    return this.#id;
  }

  get name() {
    return this.#name;
  }

  get userName() {
    return this.#userName;
  }

  get email() {
    return this.#email;
  }

  
  getInfo() {
    return {
      id: this.id,
      name: this.name,
      userName: this.userName,
      email: this.email
    };
  }
}


// js/models/Subscriber.js
'use strict';

import { User } from './User.js';

export class Subscriber extends User {
  #pages;
  #groups;
  #canMonetize;

  constructor(id, name, userName, email, pages, groups, canMonetize) {
    super(id, name, userName, email);
    this.#pages = Array.isArray(pages) ? pages : [];
    this.#groups = Array.isArray(groups) ? groups : [];
    this.#canMonetize = Boolean(canMonetize);
  }

  // Getters
  get pages() {
    return this.#pages;
  }

  get groups() {
    return this.#groups;
  }

  get canMonetize() {
    return this.#canMonetize;
  }

  
  getInfo() {
    const baseInfo = super.getInfo();
    return {
      ...baseInfo,
      pages: this.pages,
      groups: this.groups,
      canMonetize: this.canMonetize
    };
  }
}
