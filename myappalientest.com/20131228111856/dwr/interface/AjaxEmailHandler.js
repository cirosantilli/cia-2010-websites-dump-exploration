
// Provide a default path to dwr.engine
if (dwr == null) var dwr = {};
if (dwr.engine == null) dwr.engine = {};
if (DWREngine == null) var DWREngine = dwr.engine;

if (AjaxEmailHandler == null) var AjaxEmailHandler = {};
AjaxEmailHandler._path = '/dwr';
AjaxEmailHandler.performLogicSendEmail = function(p0, p1, p2, p3, callback) {
  dwr.engine._execute(AjaxEmailHandler._path, 'AjaxEmailHandler', 'performLogicSendEmail', p0, p1, p2, p3, callback);
}
AjaxEmailHandler.performLogicContactUs = function(p0, p1, p2, p3, p4, callback) {
  dwr.engine._execute(AjaxEmailHandler._path, 'AjaxEmailHandler', 'performLogicContactUs', p0, p1, p2, p3, p4, callback);
}
AjaxEmailHandler.performLogicTurnOffTipOfDay = function(p0, p1, callback) {
  dwr.engine._execute(AjaxEmailHandler._path, 'AjaxEmailHandler', 'performLogicTurnOffTipOfDay', p0, p1, callback);
}
