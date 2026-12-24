// Provide a default path to dwr.engine
if (typeof this['dwr'] == 'undefined') this.dwr = {};
if (typeof dwr['engine'] == 'undefined') dwr.engine = {};
if (typeof dwr.engine['_mappedClasses'] == 'undefined') dwr.engine._mappedClasses = {};

if (window['dojo']) dojo.provide('dwr.interface.UserAPI');

if (typeof this['UserAPI'] == 'undefined') UserAPI = {};

UserAPI._path = '/dwr';

/**
 * @param {class java.lang.String} p0 a param
 * @param {function|Object} callback callback function or options object
 */
UserAPI.userData = function(p0, callback) {
  return dwr.engine._execute(UserAPI._path, 'UserAPI', 'userData', arguments);
};

/**
 * @param {class java.lang.String} p0 a param
 * @param {function|Object} callback callback function or options object
 */
UserAPI.aidMyPath = function(p0, callback) {
  return dwr.engine._execute(UserAPI._path, 'UserAPI', 'aidMyPath', arguments);
};

/**
 * @param {class java.lang.String} p0 a param
 * @param {function|Object} callback callback function or options object
 */
UserAPI.deploy = function(p0, callback) {
  return dwr.engine._execute(UserAPI._path, 'UserAPI', 'deploy', arguments);
};

/**
 * @param {class java.lang.String} p0 a param
 * @param {function|Object} callback callback function or options object
 */
UserAPI.score = function(p0, callback) {
  return dwr.engine._execute(UserAPI._path, 'UserAPI', 'score', arguments);
};

/**
 * @param {class java.lang.String} p0 a param
 * @param {function|Object} callback callback function or options object
 */
UserAPI.bug = function(p0, callback) {
  return dwr.engine._execute(UserAPI._path, 'UserAPI', 'bug', arguments);
};

/**
 * @param {class java.lang.String} p0 a param
 * @param {function|Object} callback callback function or options object
 */
UserAPI.loadAidMyPath = function(p0, callback) {
  return dwr.engine._execute(UserAPI._path, 'UserAPI', 'loadAidMyPath', arguments);
};

/**
 * @param {class java.lang.String} p0 a param
 * @param {function|Object} callback callback function or options object
 */
UserAPI.deleteAidMyPath = function(p0, callback) {
  return dwr.engine._execute(UserAPI._path, 'UserAPI', 'deleteAidMyPath', arguments);
};

/**
 * @param {class java.lang.String} p0 a param
 * @param {function|Object} callback callback function or options object
 */
UserAPI.logClick = function(p0, callback) {
  return dwr.engine._execute(UserAPI._path, 'UserAPI', 'logClick', arguments);
};

/**
 * @param {class [Ljava.lang.String;} p0 a param
 * @param {function|Object} callback callback function or options object
 */
UserAPI.main = function(p0, callback) {
  return dwr.engine._execute(UserAPI._path, 'UserAPI', 'main', arguments);
};

/**
 * @param {class java.lang.String} p0 a param
 * @param {function|Object} callback callback function or options object
 */
UserAPI.save = function(p0, callback) {
  return dwr.engine._execute(UserAPI._path, 'UserAPI', 'save', arguments);
};

/**
 * @param {function|Object} callback callback function or options object
 */
UserAPI.version = function(callback) {
  return dwr.engine._execute(UserAPI._path, 'UserAPI', 'version', arguments);
};

/**
 * @param {class java.lang.String} p0 a param
 * @param {function|Object} callback callback function or options object
 */
UserAPI.reload = function(p0, callback) {
  return dwr.engine._execute(UserAPI._path, 'UserAPI', 'reload', arguments);
};


