class envault_server {

  service { 'docker':
    ensure => running,
    enable => true,
  }

  file { '/opt/envault':
    ensure => directory,
    owner  => 'root',
    group  => 'root',
    mode   => '0700',
  }

}

include envault_server
